import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stayDateBounds, stayNights, validDate, validStay } from '../src/lib/dates';
import { inquiryFieldErrors } from '../src/lib/inquiry-errors';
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
test('stay length counts calendar nights across leap days and clock changes', () => {
  assert.equal(stayNights('2028-02-28', '2028-03-01'), 2);
  assert.equal(stayNights('2027-03-27', '2027-03-29'), 2);
  assert.equal(stayNights('2027-10-30', '2027-11-01'), 2);
  assert.equal(stayNights('2027-02-29', '2027-03-01'), null);
  assert.equal(stayNights('2027-03-01', '2027-03-01'), null);
  assert.equal(stayNights('2027-03-02', '2027-03-01'), null);
});
test('date-picker bounds match validation at the 60-night and two-year limits', () => {
  const today = '2026-12-03';
  const normal = stayDateBounds('2026-12-10', today);
  assert.equal(normal.earliestArrival, today);
  assert.equal(normal.latestArrival, '2028-12-02');
  assert.equal(normal.earliestDeparture, '2026-12-11');
  assert.equal(normal.latestDeparture, '2027-02-08');
  assert.equal(validStay('2026-12-10', normal.earliestDeparture, today), true);
  assert.equal(validStay('2026-12-10', normal.latestDeparture, today), true);
  assert.equal(validStay('2026-12-10', '2027-02-09', today), false);
  const lastNight = stayDateBounds('2028-12-02', today);
  assert.equal(lastNight.earliestDeparture, '2028-12-03');
  assert.equal(lastNight.latestDeparture, '2028-12-03');
  assert.equal(validStay('2028-12-02', '2028-12-03', today), true);
  assert.equal(validStay('2028-12-03', '2028-12-04', today), false);
  assert.equal(validStay('2026-12-02', '2026-12-04', today), false);
  assert.equal(stayDateBounds('', today).earliestDeparture, '2026-12-04');
  assert.equal(stayDateBounds('invalid', today).latestDeparture, '2028-12-03');
  assert.equal(validStay('2028-02-29', '2028-03-01', '2026-03-01'), true);
});
test('form feedback accepts only known fields and uses local translated copy', () => {
  const fields = ['phone', 'departure', '__proto__', 'constructor', '<script>', { name: 'email' }, 'requestId'];
  const english = inquiryFieldErrors(fields, 'en', true);
  const french = inquiryFieldErrors(fields, 'fr', true);
  assert.deepEqual(Object.keys(english), ['phone', 'departure']);
  assert.notEqual(english.phone, french.phone);
  assert.deepEqual(inquiryFieldErrors('<script>', 'en', false), {});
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
