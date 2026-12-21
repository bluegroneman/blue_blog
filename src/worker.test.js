import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.js';

const valid = { name: 'Test User', email: 'test@example.com', message: 'Hello!' };
const request = (values = valid) => new Request('https://example.com/api/submit', {
  method: 'POST',
  body: new URLSearchParams(values),
});

test('sends a valid submission to the configured recipient', async () => {
  let sent;
  const response = await worker.fetch(request(), { EMAIL: { send: async (message) => { sent = message; } } });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(sent.to, 'bluegroneman10@gmail.com');
  assert.match(sent.text, /test@example.com/);
  assert.match(sent.text, /Hello!/);
});

test('rejects invalid and malformed submissions without sending', async () => {
  const env = { EMAIL: { send: () => { throw new Error('must not send'); } } };
  for (const body of [request({ ...valid, email: 'invalid' }), request({ ...valid, message: '  ' }), new Request('https://example.com/api/submit', { method: 'POST', body: 'bad' })]) {
    assert.equal((await worker.fetch(body, env)).status, 400);
  }
});

test('returns an error when email delivery fails', async () => {
  const response = await worker.fetch(request(), { EMAIL: { send: async () => { throw new Error('unavailable'); } } });
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { ok: false, error: 'send_failed' });
});

test('routes API errors and delegates assets', async () => {
  const env = { ASSETS: { fetch: () => new Response('asset') } };
  assert.equal((await worker.fetch(new Request('https://example.com/api/submit'), env)).status, 405);
  assert.equal((await worker.fetch(new Request('https://example.com/api/missing'), env)).status, 404);
  assert.equal(await (await worker.fetch(new Request('https://example.com/contact'), env)).text(), 'asset');
});