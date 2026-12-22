import DodoPayments from 'dodopayments';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  DODO_CATALOG,
  resolveSiteUrl,
  validateAndBuildCart,
} from './config/dodoProducts.js';

const app = express();
const port = Number(process.env.PORT) || 3000;
const distDir = path.resolve(import.meta.dirname, 'dist');
const downloadsDir = path.resolve(distDir, 'downloads');
const indexFile = path.join(distDir, 'index.html');

const SESSION_ID_RE = /^[a-zA-Z0-9_-]{4,128}$/;

let cachedDodoClient = null;
let cachedClientFingerprint = null;

app.disable('x-powered-by');

/**
 * Lazily constructs a DodoPayments client from server environment variables.
 * Returning an error descriptor (instead of throwing at startup) lets the site
 * boot and serve pages/downloads even before Hostinger env vars are filled in.
 */
function getDodoClient() {
  const apiKey = process.env.DODO_PAYMENTS_API_KEY?.trim() || '';
  const webhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_SECRET?.trim() || '';
  const rawEnvironment = process.env.DODO_ENVIRONMENT?.trim() || 'live_mode';

  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error: 'Payments are not configured yet. Please try again later.',
    };
  }

  if (rawEnvironment !== 'test_mode' && rawEnvironment !== 'live_mode') {
    return {
      ok: false,
      status: 503,
      error: 'Payment environment configuration is invalid.',
    };
  }

  const fingerprint = `${rawEnvironment}:${apiKey.length}:${webhookSecret.length}`;
  if (!cachedDodoClient || cachedClientFingerprint !== fingerprint) {
    cachedDodoClient = new DodoPayments({
      bearerToken: apiKey,
      // Explicitly pass DODO_PAYMENTS_WEBHOOK_SECRET because the SDK defaults to DODO_PAYMENTS_WEBHOOK_KEY.
      webhookKey: webhookSecret || null,
      environment: rawEnvironment,
      // Explicitly null baseURL so DODO_PAYMENTS_BASE_URL in the environment cannot conflict with `environment`.
      baseURL: null,
    });
    cachedClientFingerprint = fingerprint;
  }

  return {
    ok: true,
    client: cachedDodoClient,
    webhookSecret,
    environment: rawEnvironment,
  };
}

function getHeaderString(req, name) {
  const value = req.get(name);
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

// Health check endpoint for verifying the server is running
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Dodo Payments webhook MUST use raw JSON body BEFORE global express.json()
// so Standard Webhooks signature verification runs on the exact bytes sent.
app.post(
  '/api/webhooks/dodo',
  express.raw({ type: 'application/json', limit: '1mb' }),
  (req, res) => {
    const webhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_SECRET?.trim() || '';
    if (!webhookSecret) {
      res.status(503).json({ error: 'Webhook is not configured.' });
      return;
    }

    const dodo = getDodoClient();
    if (!dodo.ok) {
      res.status(dodo.status).json({ error: dodo.error });
      return;
    }

    if (!Buffer.isBuffer(req.body)) {
      res.status(400).json({ error: 'Expected raw JSON payload.' });
      return;
    }

    const webhookId = getHeaderString(req, 'webhook-id');
    const webhookSignature = getHeaderString(req, 'webhook-signature');
    const webhookTimestamp = getHeaderString(req, 'webhook-timestamp');

    if (!webhookId || !webhookSignature || !webhookTimestamp) {
      res.status(401).json({ error: 'Missing required webhook signature headers.' });
      return;
    }

    let event;
    try {
      event = dodo.client.webhooks.unwrap(req.body.toString('utf8'), {
        headers: {
          'webhook-id': webhookId,
          'webhook-signature': webhookSignature,
          'webhook-timestamp': webhookTimestamp,
        },
        key: webhookSecret,
      });
    } catch {
      res.status(401).json({ error: 'Invalid webhook signature.' });
      return;
    }

    // Log only non-sensitive event metadata (never raw payloads, secrets, or customer emails)
    const eventType = typeof event?.type === 'string' ? event.type : 'unknown';
    const paymentId =
      typeof event?.data?.payment_id === 'string' ? event.data.payment_id : null;
    const sessionId =
      typeof event?.data?.checkout_session_id === 'string'
        ? event.data.checkout_session_id
        : null;

    console.info(
      `[dodo-webhook] verified event=${eventType}` +
        (paymentId ? ` payment_id=${paymentId}` : '') +
        (sessionId ? ` session_id=${sessionId}` : ''),
    );

    res.status(200).json({ received: true });
  },
);

// Parse JSON for all other API routes (registered AFTER the raw webhook route)
app.use('/api', express.json({ limit: '16kb' }));

// Convert malformed JSON bodies into a clean JSON 400 response
app.use('/api', (err, _req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'Invalid JSON request body.' });
    return;
  }
  next(err);
});

// Create a Dodo Payments checkout session from validated catalog IDs only
app.post('/api/checkout', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const cartResult = validateAndBuildCart(req.body?.items, DODO_CATALOG);
  if (!cartResult.ok) {
    res.status(cartResult.status).json({ error: cartResult.error });
    return;
  }

  const siteUrl = resolveSiteUrl(process.env.SITE_URL);
  if (!siteUrl) {
    res.status(503).json({
      error: 'Checkout return URL is not configured yet. Please try again later.',
    });
    return;
  }

  const dodo = getDodoClient();
  if (!dodo.ok) {
    res.status(dodo.status).json({ error: dodo.error });
    return;
  }

  try {
    const session = await dodo.client.checkoutSessions.create({
      product_cart: cartResult.productCart,
      return_url: `${siteUrl}/checkout/success`,
      cancel_url: `${siteUrl}/checkout/cancel`,
      metadata: {
        item_ids: cartResult.itemIds.join(','),
      },
    });

    const rawCheckoutUrl = session?.checkout_url;
    let parsedCheckoutUrl = null;
    if (typeof rawCheckoutUrl === 'string' && rawCheckoutUrl.length > 0) {
      try {
        const candidate = new URL(rawCheckoutUrl);
        if (candidate.protocol === 'https:') {
          parsedCheckoutUrl = candidate.toString();
        }
      } catch {
        parsedCheckoutUrl = null;
      }
    }

    if (!parsedCheckoutUrl || !session?.session_id) {
      res.status(502).json({
        error: 'Unable to start checkout right now. Please try again.',
      });
      return;
    }

    res.status(200).json({
      checkoutUrl: parsedCheckoutUrl,
      sessionId: session.session_id,
    });
  } catch (err) {
    const status = typeof err?.status === 'number' ? err.status : 0;
    console.error(`[dodo-checkout] create failed status=${status}`);
    res.status(502).json({
      error: 'Unable to start checkout right now. Please try again.',
    });
  }
});

// Verify checkout status strictly on the server (never trust URL ?status= and never leak customer PII).
// Dodo appends ?payment_id=pay_...&status=... to return_url; session_id is also supported when present.
app.get('/api/checkout/status', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const rawSessionId = req.query?.session_id;
  const rawPaymentId = req.query?.payment_id;
  const sessionId = typeof rawSessionId === 'string' ? rawSessionId.trim() : '';
  const paymentId = typeof rawPaymentId === 'string' ? rawPaymentId.trim() : '';

  if (!sessionId && !paymentId) {
    res.status(400).json({ error: 'Invalid or missing checkout session ID or payment ID.' });
    return;
  }

  if (sessionId && !SESSION_ID_RE.test(sessionId)) {
    res.status(400).json({ error: 'Invalid checkout session ID.' });
    return;
  }

  if (!sessionId && paymentId && !SESSION_ID_RE.test(paymentId)) {
    res.status(400).json({ error: 'Invalid payment ID.' });
    return;
  }

  const dodo = getDodoClient();
  if (!dodo.ok) {
    res.status(dodo.status).json({ error: dodo.error });
    return;
  }

  try {
    if (sessionId) {
      const session = await dodo.client.checkoutSessions.retrieve(sessionId);
      res.status(200).json({
        sessionId: session.id,
        paymentId: session.payment_id ?? null,
        paymentStatus: session.payment_status ?? null,
        hasPayment: Boolean(session.payment_id),
      });
      return;
    }

    const payment = await dodo.client.payments.retrieve(paymentId);
    res.status(200).json({
      sessionId: payment.checkout_session_id ?? null,
      paymentId: payment.payment_id,
      paymentStatus: payment.status ?? null,
      hasPayment: true,
    });
  } catch (err) {
    const status = typeof err?.status === 'number' ? err.status : 0;
    if (status === 404) {
      res.status(404).json({ error: 'Checkout record not found.' });
      return;
    }
    console.error(`[dodo-checkout] status check failed status=${status}`);
    res.status(502).json({
      error: 'Could not verify payment status right now. Please check your email receipt.',
    });
  }
});

// Serve PDF downloads directly with strict path checks and never fall back to index.html
app.use('/downloads', (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(req.path);
  } catch {
    res.status(400).type('text/plain').send('Bad Request');
    return;
  }

  const relativePath = decodedPath.replace(/^\/+/, '');
  const targetPath = path.resolve(downloadsDir, relativePath);

  if (!targetPath.startsWith(downloadsDir + path.sep)) {
    res.status(403).type('text/plain').send('Forbidden');
    return;
  }

  if (
    targetPath.toLowerCase().endsWith('.pdf') &&
    fs.existsSync(targetPath) &&
    fs.statSync(targetPath).isFile()
  ) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(targetPath, (err) => {
      if (err && !res.headersSent) {
        res.status(500).type('text/plain').send('Internal Server Error');
      }
    });
    return;
  }

  res.status(404).type('text/plain').send('Not Found');
});

// Return JSON 404 for any unmatched /api/* route instead of serving index.html
app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Serve static production build assets
app.use(
  express.static(distDir, {
    dotfiles: 'ignore',
    index: 'index.html',
  }),
);

// SPA fallback for all non-API routes (React Router)
app.get('*', (_req, res) => {
  if (!fs.existsSync(indexFile)) {
    res
      .status(500)
      .type('text/plain')
      .send('Build output not found. Run "npm run build" first.');
    return;
  }

  res.sendFile(indexFile, (err) => {
    if (err && !res.headersSent) {
      res.status(500).type('text/plain').send('Internal Server Error');
    }
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Warmspoon server listening on http://0.0.0.0:${port}`);
});
