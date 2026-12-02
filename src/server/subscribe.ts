export const MAX_SUBSCRIBE_BODY_BYTES = 2048;
export const MAX_EMAIL_LENGTH = 254;
export const SERVER_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ProviderConfig {
  apiKey: string;
  groupId?: string;
}

export interface SubscribeEnv {
  MAILERLITE_API_KEY?: string;
  MAILERLITE_GROUP_ID?: string;
  SITE_URL?: string;
  NODE_ENV?: string;
}

export type EmailValidationResult =
  | { ok: true; email: string }
  | { ok: false; error: 'invalid_email' };

export type ProviderCallResult =
  | { ok: true }
  | { ok: false; status: number; message: string };

export interface SubscribeHttpResult {
  status: number;
  body: Record<string, unknown>;
}

/**
 * Pure server-side email validation (trimmed, <= 254 chars, valid format).
 */
export function validateSubscribeEmail(raw: unknown): EmailValidationResult {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'invalid_email' };
  }

  const trimmed = raw.trim();
  if (
    trimmed.length === 0 ||
    trimmed.length > MAX_EMAIL_LENGTH ||
    !SERVER_EMAIL_REGEX.test(trimmed)
  ) {
    return { ok: false, error: 'invalid_email' };
  }

  return { ok: true, email: trimmed };
}

/**
 * Verifies the request Origin matches SITE_URL (or localhost in non-production).
 */
export function isAllowedOrigin(
  originHeader: string | undefined,
  siteUrl: string | undefined,
  isProduction: boolean
): boolean {
  if (!originHeader || typeof originHeader !== 'string') {
    return false;
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return false;
  }

  if (parsedOrigin.protocol !== 'http:' && parsedOrigin.protocol !== 'https:') {
    return false;
  }

  if (
    !isProduction &&
    (parsedOrigin.hostname === 'localhost' || parsedOrigin.hostname === '127.0.0.1')
  ) {
    return true;
  }

  if (!siteUrl || siteUrl.trim().length === 0) {
    return false;
  }

  try {
    const allowedUrl = new URL(siteUrl.trim());
    return parsedOrigin.origin === allowedUrl.origin;
  } catch {
    return false;
  }
}

/**
 * Provider call isolated in one function so MailerLite can be swapped
 * for Mailchimp or ConvertKit later without touching validation or routes.
 */
export async function subscribeWithProvider(
  email: string,
  config: ProviderConfig,
  fetchFn: typeof fetch = fetch
): Promise<ProviderCallResult> {
  const payload: { email: string; status: string; groups?: string[] } = {
    email,
    status: 'active',
  };

  if (config.groupId && config.groupId.trim().length > 0) {
    payload.groups = [config.groupId.trim()];
  }

  try {
    const response = await fetchFn('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { ok: true };
    }

    let detail = `HTTP ${response.status}`;
    try {
      const data = (await response.json()) as { message?: unknown };
      if (typeof data?.message === 'string' && data.message.length > 0) {
        detail = `${response.status} ${data.message}`;
      }
    } catch {
      // Ignore unparseable provider error payload
    }

    return { ok: false, status: response.status, message: detail };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error';
    return { ok: false, status: 0, message };
  }
}

/**
 * Validates payload, verifies provider config, and performs the subscription call.
 */
export async function processSubscribeRequest(
  body: unknown,
  env: SubscribeEnv,
  fetchFn: typeof fetch = fetch
): Promise<SubscribeHttpResult> {
  const emailRaw =
    body && typeof body === 'object' && 'email' in body
      ? (body as { email?: unknown }).email
      : undefined;

  const validated = validateSubscribeEmail(emailRaw);
  if (!validated.ok) {
    return { status: 400, body: { error: 'invalid_email' } };
  }

  const apiKey = env.MAILERLITE_API_KEY?.trim();
  if (!apiKey) {
    return { status: 503, body: { error: 'not_configured' } };
  }

  const result = await subscribeWithProvider(
    validated.email,
    {
      apiKey,
      groupId: env.MAILERLITE_GROUP_ID,
    },
    fetchFn
  );

  if (!result.ok) {
    console.error(`Subscribe provider error (${result.status}): ${result.message}`);
    return { status: 502, body: { error: 'subscribe_failed' } };
  }

  return { status: 200, body: { ok: true } };
}
