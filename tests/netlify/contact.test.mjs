import assert from 'node:assert/strict';
import test from 'node:test';
import contact, { config, validateContactPayload } from '../../netlify/functions/contact.mjs';

test('normalizes and validates contact payloads', () => {
  assert.deepEqual(
    validateContactPayload({
      name: '  Ada Lovelace  ',
      email: '  ADA@EXAMPLE.COM ',
      message: '  A sufficiently long message.  ',
      website: '',
    }),
    {
      value: {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        message: 'A sufficiently long message.',
      },
    }
  );
});

test('rejects malformed input and silently accepts the honeypot', () => {
  assert.deepEqual(
    validateContactPayload({ name: 'A', email: 'bad', message: 'short', website: '' }),
    { error: 'Please enter a valid name.' }
  );
  assert.deepEqual(validateContactPayload({ website: 'https://spam.example' }), { honeypot: true });
  assert.deepEqual(
    validateContactPayload({ name: 'Ada', email: 'ada.@example.com', message: 'A long message.' }),
    { error: 'Please enter a valid email address.' }
  );
});

test('rejects cross-origin and non-JSON requests', async () => {
  const crossOrigin = await contact(
    new Request('https://example.com/api/contact', {
      method: 'POST',
      headers: { Origin: 'https://attacker.example', 'Content-Type': 'application/json' },
      body: '{}',
    })
  );
  assert.equal(crossOrigin.status, 403);

  const wrongType = await contact(
    new Request('https://example.com/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: '{}',
    })
  );
  assert.equal(wrongType.status, 415);

  const jsonPrefix = await contact(new Request('https://example.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json-invalid' },
    body: '{}',
  }));
  assert.equal(jsonPrefix.status, 415);
});

test('stops reading oversized bodies without depending on Content-Length', async () => {
  let cancelled = false;
  const body = new ReadableStream({
    pull(controller) {
      controller.enqueue(new Uint8Array(16 * 1024).fill(32));
    },
    cancel() {
      cancelled = true;
    },
  });
  const response = await contact(new Request('https://example.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    duplex: 'half',
  }));

  assert.equal(response.status, 413);
  assert.equal(cancelled, true);
});

test('accepts a maximum-length multibyte message split across stream chunks', async (t) => {
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    assert.equal(JSON.parse(options.body).template_params.message, '文'.repeat(5000));
    return new Response(null, { status: 200 });
  });
  t.mock.property(process, 'env', {
    EMAILJS_SERVICE_ID: 'service',
    EMAILJS_TEMPLATE_ID: 'template',
    EMAILJS_PUBLIC_KEY: 'public',
  });
  const message = '文'.repeat(5000);
  const prefix = '{"name":"Ada","email":"ada@example.com","message":"';
  const bytes = new TextEncoder().encode(prefix + message + '"}');
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes.slice(0, prefix.length + 1));
      controller.enqueue(bytes.slice(prefix.length + 1));
      controller.close();
    },
  });
  const response = await contact(new Request('https://example.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body,
    duplex: 'half',
  }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, message: 'Message sent successfully!' });
});

test('declares an IP-based three-per-minute platform rate limit', () => {
  assert.deepEqual(config.method, ['POST']);
  assert.deepEqual(config.rateLimit, {
    action: 'rate_limit',
    aggregateBy: ['ip'],
    windowLimit: 3,
    windowSize: 60,
  });
});
