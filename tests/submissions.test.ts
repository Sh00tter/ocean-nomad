import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { saveSubmission, SubmissionError } from '../src/server/submissions';
import { emailContents, escapeHtml } from '../src/server/email';
import { verifyTurnstile } from '../src/server/turnstile';
import { booking } from './fixtures';

test('concurrent retries and matching content save exactly one record', async () => {
  let saves = 0;
  const order: string[] = [];
  const dependencies = { persist: async () => { saves++; order.push('saved'); }, notify: async () => { order.push('email'); return 'disabled' as const; }, verify: async () => true };
  const data = booking();
  const results = await Promise.all([saveSubmission('booking', data, '127.0.0.1', dependencies), saveSubmission('booking', data, '127.0.0.1', dependencies), saveSubmission('booking', { ...data, requestId: randomUUID() }, '127.0.0.1', dependencies)]);
  assert.equal(saves, 1);
  assert.deepEqual(order, ['saved', 'email']);
  assert.equal(new Set(results.map(result => result.reference)).size, 1);
  await assert.rejects(saveSubmission('booking', { ...data, guests: 3 }, '127.0.0.1', dependencies), (error: unknown) => error instanceof SubmissionError && error.status === 409);
});
test('email failure preserves a successful saved enquiry', async () => {
  let saved = false;
  const result = await saveSubmission('booking', booking(), '127.0.0.1', { persist: async () => { saved = true; }, notify: async () => { throw new Error('provider failure'); }, verify: async () => true });
  assert.equal(saved, true);
  assert.match(result.reference, /^ON-[A-F0-9]{12}$/);
  assert.equal(result.emailDelivery, 'failed');
});
test('disk failure never acknowledges success or sends email, and permits a later retry', async () => {
  const data = booking();
  let notified = false;
  await assert.rejects(saveSubmission('booking', data, '127.0.0.1', { persist: async () => { throw new Error('disk full'); }, notify: async () => { notified = true; return 'sent' as const; }, verify: async () => true }));
  assert.equal(notified, false);
  const result = await saveSubmission('booking', data, '127.0.0.1', { persist: async () => {}, notify: async () => 'disabled' as const, verify: async () => true });
  assert.match(result.reference, /^ON-/);
});
test('failed anti-spam verification cannot persist or notify', async () => {
  let saved = false;
  await assert.rejects(saveSubmission('booking', booking(), '127.0.0.1', { persist: async () => { saved = true; }, notify: async () => 'sent' as const, verify: async () => false }), (error: unknown) => error instanceof SubmissionError && error.status === 400);
  assert.equal(saved, false);
});
test('email templates escape user HTML and explicitly disclaim reservation confirmation', () => {
  const message = emailContents('booking', { reference: 'ON-TEST', lang: 'en', name: '<img src=x onerror=alert(1)>', message: '<script>alert(1)</script>', email: 'guest@example.com' });
  assert.doesNotMatch(message.html, /<img|<script/);
  assert.match(message.html, /&lt;script&gt;/);
  assert.match(message.text, /not a booking confirmation/);
  assert.equal(escapeHtml('&<>"\''), '&amp;&lt;&gt;&quot;&#39;');
});
test('Turnstile verification requires success, matching hostname and matching form action', async () => {
  const saved = { ...process.env };
  process.env.PUBLIC_SITE_URL = 'https://ocean.example';
  process.env.PUBLIC_TURNSTILE_SITE_KEY = 'test-public-key';
  process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY = 'test-secret-key';
  const fetcher = (body: Record<string, unknown>) => (async () => new Response(JSON.stringify(body), { status: 200 })) as typeof fetch;
  try {
    assert.equal(await verifyTurnstile('token', '127.0.0.1', 'booking', fetcher({ success: true, hostname: 'ocean.example', action: 'booking' })), true);
    assert.equal(await verifyTurnstile('token', '127.0.0.1', 'booking', fetcher({ success: true, hostname: 'evil.example', action: 'booking' })), false);
    assert.equal(await verifyTurnstile('token', '127.0.0.1', 'booking', fetcher({ success: true, hostname: 'ocean.example', action: 'newsletter' })), false);
    assert.equal(await verifyTurnstile('', '127.0.0.1', 'booking', fetcher({ success: true })), false);
  } finally {
    for (const key of ['PUBLIC_SITE_URL', 'PUBLIC_TURNSTILE_SITE_KEY', 'CLOUDFLARE_TURNSTILE_SECRET_KEY']) { if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key]; }
  }
});
