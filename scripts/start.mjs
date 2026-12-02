import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { isIP } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { securityHeaders } from './security.mjs';
import routes from '../src/data/routes.json' with { type: 'json' };

const root = fileURLToPath(new URL('../dist/client/', import.meta.url));
const { handler } = await import('../dist/server/entry.mjs');
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const routeEntries = Object.entries(routes).flatMap(([lang, entries]) => Object.entries(entries).map(([page, url]) => ({ lang, page, url })));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };
const htmlCache = new Map();
async function sendHtml(req, res, file, status = 200) {
  let cached = htmlCache.get(file);
  if (!cached) {
    const content = await readFile(file, 'utf8');
    cached = { content, headers: securityHeaders(content) };
    htmlCache.set(file, cached);
  }
  res.writeHead(status, { ...cached.headers, 'Content-Type': mime['.html'], 'Content-Length': Buffer.byteLength(cached.content), 'Cache-Control': 'public, max-age=0, must-revalidate' });
  res.end(req.method === 'HEAD' ? undefined : cached.content);
}
const server = createServer({ maxHeaderSize: 16384, requestTimeout: 15000, headersTimeout: 10000 }, async (req, res) => {
  for (const [key, value] of Object.entries(securityHeaders())) res.setHeader(key, value);
  try {
    // Forwarded client addresses are accepted only behind an explicitly trusted proxy.
    const forwarded = typeof req.headers['x-forwarded-for'] === 'string' ? req.headers['x-forwarded-for'].split(',')[0].trim() : '';
    if (process.env.TRUST_PROXY !== 'true' || !isIP(forwarded)) delete req.headers['x-forwarded-for'];
    else req.headers['x-forwarded-for'] = forwarded;
    if (process.env.TRUST_PROXY !== 'true') for (const key of ['forwarded', 'x-forwarded-host', 'x-forwarded-proto', 'x-forwarded-port']) delete req.headers[key];
    const url = new URL(req.url || '/', 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\0') || pathname.includes('\\') || pathname.split('/').some(segment => segment.startsWith('.'))) { res.writeHead(404); res.end(); return; }
    const current = routeEntries.find(entry => entry.url === (pathname === '/' ? '/' : pathname.replace(/\/$/, '')));
    const lang = url.searchParams.get('lang');
    if (current && ['GET', 'HEAD'].includes(req.method) && (lang === 'en' || lang === 'fr')) {
      url.searchParams.delete('lang');
      const target = routes[lang][current.page] + (url.searchParams.size ? `?${url.searchParams}` : '');
      res.writeHead(308, { Location: target, 'Cache-Control': 'no-store' }); res.end(); return;
    }
    if (pathname.startsWith('/api/')) {
      if (!['/api/booking', '/api/contact', '/api/newsletter', '/api/health'].includes(pathname)) { res.writeHead(404, { 'Content-Type': 'application/json' }); res.end(JSON.stringify({ error: 'not_found' })); return; }
      await handler(req, res); return;
    }
    if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return; }
    if (current) {
      if (pathname !== current.url) { res.writeHead(308, { Location: current.url + url.search }); res.end(); return; }
      await sendHtml(req, res, path.join(root, current.url, 'index.html')); return;
    }
    const file = path.resolve(root, `.${pathname}`);
    const relative = path.relative(root, file);
    if (!relative.startsWith('..') && !path.isAbsolute(relative) && !file.endsWith('.html')) {
      const info = await stat(file).catch(() => null);
      if (info?.isFile() && mime[path.extname(file)]) {
        res.writeHead(200, { 'Content-Type': mime[path.extname(file)], 'Content-Length': info.size, 'Cache-Control': /^\/(?:_astro\/|images\/optimized\/)/.test(pathname) ? 'public, max-age=31536000, immutable' : 'public, max-age=3600' });
        if (req.method === 'HEAD') res.end(); else createReadStream(file).on('error', () => res.destroy()).pipe(res);
        return;
      }
    }
    await sendHtml(req, res, path.join(root, '404.html'), 404);
  } catch {
    if (!res.headersSent) res.writeHead(503, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error: 'temporarily_unavailable' }));
  }
});
server.listen(port, host, () => console.log(`Ocean Nomad · http://${host}:${server.address().port}`));
function shutdown() { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); }
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
