import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validDate, validStay } from '../src/lib/dates';
import { bookingSchema, contactSchema, newsletterSchema } from '../src/server/validation';
import { languageRedirect, identifyPath } from '../src/lib/routes';
import { RateLimiter } from '../src/server/limits';
import { contentSecurityPolicy, securityHeaders } from '../scripts/security.mjs';
import { booking, futureDate } from './fixtures';

test('date validation rejects impossible dates, reversed ranges, past dates, excessive stays and distant arrivals', () => {
  assert.equal(validDate('2027-02-29'), false);
  assert.equal(validDate('2028-02-29'), true);
  assert.equal(validDate('2026-13-01'), false);
  assert.equal(validStay(futureDate(2), futureDate(1)), false);
  assert.equal(validStay(futureDate(-2), futureDate(2)), false);
  assert.equal(validStay(futureDate(1), futureDate(62)), false);
  assert.equal(validStay(futureDate(800), futureDate(807)), false);
  assert.equal(validStay(futureDate(1), futureDate(8)), true);
});
test('booking schema rejects header injection, bad selections, unknown fields and missing consent', () => {
  const valid = booking();
  for (const mutation of [{ email: 'guest@example.com\r\nBcc: attacker@example.com' }, { name: 'Guest\nInjected' }, { roomId: 'unknown' }, { packageId: '../private' }, { guests: 0 }, { guests: 13 }, { guests: 1.5 }, { guests: '2' }, { consent: false }, { requestId: 'not-a-uuid' }, { admin: true }, { currency: 'BTC' }]) {
    assert.equal(bookingSchema.safeParse({ ...valid, ...mutation }).success, false, JSON.stringify(mutation));
  }
  assert.equal(bookingSchema.safeParse(valid).success, true);
});
test('contact and newsletter enforce consent, valid emails and constrained fields', () => {
  const base = { email: 'guest@example.com', consent: true, lang: 'fr', requestId: crypto.randomUUID() };
  assert.equal(newsletterSchema.safeParse(base).success, true);
  assert.equal(newsletterSchema.safeParse({ ...base, consent: false }).success, false);
  assert.equal(newsletterSchema.safeParse({ ...base, email: '<script>alert(1)</script>' }).success, false);
  assert.equal(contactSchema.safeParse({ ...base, name: 'Test Guest', subject: 'privacy', message: 'Please remove my details.' }).success, true);
  assert.equal(contactSchema.safeParse({ ...base, name: 'Test Guest', subject: 'admin', message: 'A sufficiently long message.' }).success, false);
});
test('language redirects stay within known routes and preserve booking selections', () => {
  assert.equal(languageRedirect(new URL('https://example.com/book?lang=fr&room=room-1&package=first-wave')), '/fr/reservation?room=room-1&package=first-wave');
  assert.equal(languageRedirect(new URL('https://example.com/fr/hebergement?lang=en')), '/accommodation');
  assert.equal(languageRedirect(new URL('https://example.com/unknown?lang=fr')), undefined);
  assert.equal(languageRedirect(new URL('https://example.com/?lang=https://evil.example')), undefined);
  assert.equal(identifyPath('/fr/surf')?.page, 'surf');
});
test('rate limits expire, isolate clients and cap memory', () => {
  const limiter = new RateLimiter(2);
  assert.equal(limiter.take('a', 1, 1000, 0).allowed, true);
  assert.equal(limiter.take('a', 1, 1000, 1).allowed, false);
  assert.equal(limiter.take('b', 1, 1000, 1).allowed, true);
  assert.equal(limiter.take('c', 1, 1000, 1).allowed, false);
  assert.equal(limiter.take('a', 1, 1000, 1001).allowed, true);
});
test('production CSP hashes inline code and blocks unsafe execution and framing', () => {
  const csp = contentSecurityPolicy('<script>console.log(1)</script><style>body{margin:0}</style>');
  assert.match(csp, /sha256-/);
  assert.match(csp, /frame-ancestors 'none'/);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
  assert.equal(securityHeaders()['X-Content-Type-Options'], 'nosniff');
  const previous = process.env.PUBLIC_SITE_URL;
  process.env.PUBLIC_SITE_URL = 'https://ocean.example';
  assert.equal(securityHeaders()['Strict-Transport-Security'], 'max-age=31536000');
  if (previous === undefined) delete process.env.PUBLIC_SITE_URL; else process.env.PUBLIC_SITE_URL = previous;
});
