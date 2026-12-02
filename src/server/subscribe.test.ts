import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isAllowedOrigin,
  processSubscribeRequest,
  validateSubscribeEmail,
} from './subscribe';

test('validateSubscribeEmail accepts normalized valid emails and rejects invalid inputs', () => {
  assert.deepEqual(validateSubscribeEmail('  Chef.Jane+warmspoon@Example.com  '), {
    ok: true,
    email: 'Chef.Jane+warmspoon@Example.com',
  });

  assert.deepEqual(validateSubscribeEmail(''), { ok: false, error: 'invalid_email' });
  assert.deepEqual(validateSubscribeEmail('   '), { ok: false, error: 'invalid_email' });
  assert.deepEqual(validateSubscribeEmail(null), { ok: false, error: 'invalid_email' });
  assert.deepEqual(validateSubscribeEmail(12345), { ok: false, error: 'invalid_email' });
  assert.deepEqual(validateSubscribeEmail('missing-at.com'), {
    ok: false,
    error: 'invalid_email',
  });
  assert.deepEqual(validateSubscribeEmail('bad@localhost'), {
    ok: false,
    error: 'invalid_email',
  });
  assert.deepEqual(validateSubscribeEmail('bad@a.c'), {
    ok: false,
    error: 'invalid_email',
  });
  assert.deepEqual(validateSubscribeEmail('two words@example.com'), {
    ok: false,
    error: 'invalid_email',
  });

  const tooLong = `${'a'.repeat(245)}@example.com`;
  assert.ok(tooLong.length > 254);
  assert.deepEqual(validateSubscribeEmail(tooLong), {
    ok: false,
    error: 'invalid_email',
  });
});

test('isAllowedOrigin enforces SITE_URL in production and allows localhost in dev', () => {
  assert.equal(isAllowedOrigin('http://localhost:3000', 'https://warmspoon.com', false), true);
  assert.equal(isAllowedOrigin('http://127.0.0.1:5173', 'https://warmspoon.com', false), true);
  assert.equal(isAllowedOrigin('http://localhost:3000', 'https://warmspoon.com', true), false);
  assert.equal(isAllowedOrigin('https://warmspoon.com', 'https://warmspoon.com', true), true);
  assert.equal(isAllowedOrigin('https://evil.example', 'https://warmspoon.com', true), false);
  assert.equal(isAllowedOrigin(undefined, 'https://warmspoon.com', false), false);
});

test('processSubscribeRequest returns 400 on invalid email and 503 when not configured', async () => {
  const invalid = await processSubscribeRequest({ email: 'not-valid' }, {});
  assert.equal(invalid.status, 400);
  assert.deepEqual(invalid.body, { error: 'invalid_email' });

  const unconfigured = await processSubscribeRequest({ email: 'cook@example.com' }, {});
  assert.equal(unconfigured.status, 503);
  assert.deepEqual(unconfigured.body, { error: 'not_configured' });
});

test('processSubscribeRequest posts to MailerLite with Bearer auth and handles provider success/failure', async () => {
  let capturedUrl = '';
  let capturedHeaders: Record<string, string> = {};
  let capturedBody = '';

  const mockOkFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    capturedUrl = String(url);
    capturedHeaders = (init?.headers ?? {}) as Record<string, string>;
    capturedBody = String(init?.body ?? '');
    return new Response(JSON.stringify({ data: { id: '1' } }), { status: 201 });
  }) as typeof fetch;

  const ok = await processSubscribeRequest(
    { email: '  cook@example.com ' },
    { MAILERLITE_API_KEY: 'ml-secret-key', MAILERLITE_GROUP_ID: 'grp_123' },
    mockOkFetch
  );

  assert.equal(ok.status, 200);
  assert.deepEqual(ok.body, { ok: true });
  assert.equal(capturedUrl, 'https://connect.mailerlite.com/api/subscribers');
  assert.equal(capturedHeaders.Authorization, 'Bearer ml-secret-key');
  assert.deepEqual(JSON.parse(capturedBody), {
    email: 'cook@example.com',
    status: 'active',
    groups: ['grp_123'],
  });

  const mockFailFetch = (async () =>
    new Response(JSON.stringify({ message: 'Unauthorized' }), { status: 401 })) as typeof fetch;

  const fail = await processSubscribeRequest(
    { email: 'cook@example.com' },
    { MAILERLITE_API_KEY: 'ml-secret-key' },
    mockFailFetch
  );
  assert.equal(fail.status, 502);
  assert.deepEqual(fail.body, { error: 'subscribe_failed' });
});
