import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { startTestServer } from './server-helper';
import { booking } from './fixtures';
import { pages, pathFor } from '../src/lib/routes';
import { metadata } from '../src/data/site';
import { rooms } from '../src/data/catalog';
import { imageFor } from '../src/lib/images';
let server: Awaited<ReturnType<typeof startTestServer>>;
let builtOrigin: string;
const headers = { Origin: 'http://localhost:3000', 'Content-Type': 'application/json' };
const post = (endpoint: string, body: unknown, overrides: Record<string, string> = {}) => fetch(`${server.base}/api/${endpoint}`, { method: 'POST', headers: { ...headers, ...overrides }, body: JSON.stringify(body) });
before(async () => {
  server = await startTestServer();
  const xml = await readFile('dist/client/sitemap.xml', 'utf8');
  builtOrigin = new URL(xml.match(/<loc>(.*?)<\/loc>/)![1]).origin;
});
after(async () => { await server?.stop(); });

test('all 12 public pages serve static bilingual HTML with unique SEO and reciprocal alternates', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const lang of ['en', 'fr'] as const) for (const page of pages) {
    const response = await fetch(server.base + pathFor(page, lang));
    assert.equal(response.status, 200, `${lang}/${page}`);
    const html = await response.text();
    assert.match(html, new RegExp(`<html lang=${String.fromCharCode(34)}${lang}`));
    const title = html.match(/<title>(.*?)<\/title>/)?.[1].replaceAll('&amp;', '&');
    assert.equal(title, metadata[lang][page].title);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
    assert.ok(html.includes(`hreflang="en" href="${builtOrigin}${pathFor(page, 'en')}"`));
    assert.ok(html.includes(`hreflang="fr" href="${builtOrigin}${pathFor(page, 'fr')}"`));
    assert.ok(html.includes('rel="canonical"'));
    assert.ok(html.includes('BreadcrumbList'));
    assert.ok(html.includes('LodgingBusiness'));
    assert.ok(!html.includes('aggregateRating'));
    titles.add(title);
    descriptions.add(html.match(/<meta name="description" content="(.*?)"/)?.[1]);
    for (const image of html.matchAll(/<img\s[^>]+>/g)) { assert.match(image[0], /width="\d+"/); assert.match(image[0], /height="\d+"/); assert.match(image[0], /loading="(?:lazy|eager)"/); }
    if (page === 'accommodation') for (const room of rooms) {
      assert.ok(html.includes(`id="${room.id}"`), `Room ${room.id} is absent from initial HTML`);
      assert.ok(html.includes(imageFor(room.images[0]).src), `Room ${room.id} photograph is absent from initial HTML`);
    }
  }
  assert.equal(titles.size, 12);
  assert.equal(descriptions.size, 12);
});
test('sitemap contains 12 public pages and robots links to it', async () => {
  const sitemap = await (await fetch(server.base + '/sitemap.xml')).text();
  assert.equal((sitemap.match(/<loc>/g) || []).length, 12);
  assert.ok(!sitemap.includes('/api/'));
  const robots = await (await fetch(server.base + '/robots.txt')).text();
  assert.ok(robots.includes(`Sitemap: ${builtOrigin}/sitemap.xml`));
  assert.match(robots, /User-agent: \*/);
});
test('legacy language redirects retain the current page and booking query parameters', async () => {
  const response = await fetch(server.base + '/book?lang=fr&room=room-1&package=first-wave', { redirect: 'manual' });
  assert.equal(response.status, 308);
  assert.equal(response.headers.get('location'), '/fr/reservation?room=room-1&package=first-wave');
  const unknown = await fetch(server.base + '/missing?lang=fr', { redirect: 'manual' });
  assert.equal(unknown.status, 404);
  const unsafe = await fetch(server.base + '/?lang=https://evil.example', { redirect: 'manual' });
  assert.equal(unsafe.status, 200);
});
test('unknown routes and private files are inaccessible; public pages restrict methods', async () => {
  for (const url of ['/missing', '/data/bookings.jsonl', '/.env', '/src/server/config.ts', '/api/missing']) assert.equal((await fetch(server.base + url)).status, 404, url);
  assert.equal((await fetch(server.base + '/about', { method: 'POST' })).status, 405);
  const head = await fetch(server.base + '/', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
});
test('production HTML has enforced security headers and hash-based CSP', async () => {
  const response = await fetch(server.base + '/');
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.match(response.headers.get('permissions-policy') || '', /camera=\(\)/);
  const csp = response.headers.get('content-security-policy') || '';
  assert.match(csp, /sha256-/);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
});
test('health is read-only and reveals no disk path or server secrets', async () => {
  const response = await fetch(server.base + '/api/health');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok', turnstile: null });
  assert.equal((await post('health', {})).status, 405);
});
test('booking rejects unsupported methods, missing or foreign origins, and wrong content types', async () => {
  assert.equal((await fetch(server.base + '/api/booking')).status, 405);
  assert.equal((await fetch(server.base + '/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status, 403);
  assert.equal((await post('booking', {}, { Origin: 'https://evil.example' })).status, 403);
  // Astro may reject a simple cross-origin POST before our JSON-only handler.
  assert.ok([403, 415].includes((await post('booking', {}, { 'Content-Type': 'text/plain' })).status));
});
test('booking rejects invalid IDs, oversized payloads and honeypots before persistence', async () => {
  assert.equal((await post('booking', { ...booking(), roomId: 'fake-room' })).status, 400);
  assert.equal((await post('booking', { padding: 'x'.repeat(20000) })).status, 413);
  assert.equal((await post('booking', booking({ website: 'bot-site' }))).status, 400);
});
const validBooking = booking({ roomId: 'room-5' });
test('valid booking and duplicate return one saved record and never confirm a reservation', async () => {
  const first = await post('booking', validBooking);
  assert.equal(first.status, 201);
  const result = await first.json();
  assert.equal(result.saved, true);
  assert.equal(result.confirmed, false);
  assert.equal(result.emailDelivery, 'disabled');
  const duplicate = await post('booking', validBooking);
  assert.equal(duplicate.status, 201);
  assert.equal((await duplicate.json()).reference, result.reference);
  const saved = (await readFile(path.join(server.directory, 'bookings.jsonl'), 'utf8')).trim().split('\n').map(line => JSON.parse(line));
  assert.equal(saved.length, 1);
  assert.equal(saved[0].email, validBooking.email);
  assert.equal(saved[0].reference, result.reference);
  assert.equal(saved[0].turnstileToken, undefined);
  assert.equal(saved[0].website, undefined);
});
test('reusing an idempotency key with different content is a conflict', async () => { assert.equal((await post('booking', { ...validBooking, guests: 3 })).status, 409); });
test('per-IP booking rate limit cannot be bypassed by spoofing X-Forwarded-For', async () => {
  const response = await post('booking', booking(), { 'X-Forwarded-For': '192.0.2.100' });
  assert.equal(response.status, 429);
  assert.ok(Number(response.headers.get('retry-after')) > 0);
});
test('contact and newsletter are persisted separately with explicit consent', async () => {
  const contact = await post('contact', { name: 'Test Guest', email: 'contact@example.com', subject: 'general', message: 'A test message for the Ocean Nomad team.', consent: true, requestId: crypto.randomUUID(), lang: 'fr' });
  assert.equal(contact.status, 201);
  const newsletter = await post('newsletter', { email: 'newsletter@example.com', consent: true, requestId: crypto.randomUUID(), lang: 'en' });
  assert.equal(newsletter.status, 201);
  assert.equal(JSON.parse((await readFile(path.join(server.directory, 'contacts.jsonl'), 'utf8')).trim()).lang, 'fr');
  assert.equal(JSON.parse((await readFile(path.join(server.directory, 'newsletter.jsonl'), 'utf8')).trim()).consent, true);
});
test('chunked oversized JSON is rejected without relying on Content-Length', async () => {
  const body = new ReadableStream({ start(controller) { controller.enqueue(new TextEncoder().encode('{"message":"' + 'x'.repeat(17000) + '"}')); controller.close(); } });
  const response = await fetch(server.base + '/api/contact', { method: 'POST', headers, body, duplex: 'half' } as RequestInit);
  assert.equal(response.status, 413);
});
test('unwritable storage returns a generic failure and never reports success', async () => {
  const marker = path.join(server.directory, 'not-a-directory');
  await writeFile(marker, 'test');
  const broken = await startTestServer({ DATA_DIRECTORY: marker });
  try {
    const response = await fetch(broken.base + '/api/booking', { method: 'POST', headers, body: JSON.stringify(booking()) });
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: 'temporarily_unavailable' });
    assert.equal((await fetch(broken.base + '/api/health')).status, 503);
  } finally { await broken.stop(); }
});
