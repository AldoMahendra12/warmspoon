import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  MAX_SUBSCRIBE_BODY_BYTES,
  isAllowedOrigin,
  processSubscribeRequest,
} from '../src/server/subscribe';

interface ServerlessRequest extends IncomingMessage {
  body?: unknown;
}

interface ServerlessResponse extends ServerResponse {
  status?: (code: number) => ServerlessResponse;
  json?: (payload: unknown) => void;
}

function sendJson(
  res: ServerlessResponse,
  statusCode: number,
  payload: Record<string, unknown>
): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const statusRes = res.status(statusCode);
    if (typeof statusRes.json === 'function') {
      statusRes.json(payload);
      return;
    }
  }

  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(
  req: ServerlessRequest
): Promise<{ ok: true; body: unknown } | { ok: false; status: number; error: string }> {
  const contentLengthHeader = req.headers['content-length'];
  if (typeof contentLengthHeader === 'string') {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > MAX_SUBSCRIBE_BODY_BYTES) {
      return { ok: false, status: 413, error: 'payload_too_large' };
    }
  }

  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_SUBSCRIBE_BODY_BYTES) {
        return { ok: false, status: 413, error: 'payload_too_large' };
      }
      try {
        return { ok: true, body: JSON.parse(req.body) };
      } catch {
        return { ok: false, status: 400, error: 'invalid_json' };
      }
    }

    if (typeof req.body === 'object' && req.body !== null) {
      const serialized = JSON.stringify(req.body);
      if (Buffer.byteLength(serialized, 'utf8') > MAX_SUBSCRIBE_BODY_BYTES) {
        return { ok: false, status: 413, error: 'payload_too_large' };
      }
      return { ok: true, body: req.body };
    }

    return { ok: false, status: 400, error: 'invalid_json' };
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    totalBytes += buf.length;
    if (totalBytes > MAX_SUBSCRIBE_BODY_BYTES) {
      return { ok: false, status: 413, error: 'payload_too_large' };
    }
    chunks.push(buf);
  }

  const rawText = Buffer.concat(chunks).toString('utf8').trim();
  if (!rawText) {
    return { ok: false, status: 400, error: 'invalid_email' };
  }

  try {
    return { ok: true, body: JSON.parse(rawText) };
  } catch {
    return { ok: false, status: 400, error: 'invalid_json' };
  }
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'method_not_allowed' });
    return;
  }

  const originHeader =
    typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isAllowedOrigin(originHeader, process.env.SITE_URL, isProd)) {
    sendJson(res, 403, { error: 'forbidden_origin' });
    return;
  }

  const parsed = await readJsonBody(req);
  if (!parsed.ok) {
    sendJson(res, parsed.status, { error: parsed.error });
    return;
  }

  const result = await processSubscribeRequest(parsed.body, process.env);
  sendJson(res, result.status, result.body);
}
