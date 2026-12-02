import type { APIContext } from 'astro';
import { schemas, type SubmissionKind } from './validation';
import { clientKey, limiter } from './limits';
import { serverConfig } from './config';
import { saveSubmission, SubmissionError } from './submissions';
const MAX_BYTES = 16384;
export const json = (value: unknown, status = 200, headers: Record<string, string> = {}) => new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers } });
async function limitedJson(request: Request): Promise<unknown> {
  const declared = request.headers.get('content-length');
  if (declared && (!/^\d+$/.test(declared) || Number(declared) > MAX_BYTES)) throw new SubmissionError(413, 'payload_too_large');
  const reader = request.body?.getReader();
  if (!reader) throw new SubmissionError(400, 'invalid_request');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BYTES) { await reader.cancel(); throw new SubmissionError(413, 'payload_too_large'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new SubmissionError(400, 'invalid_json'); }
}
export async function handleSubmission(kind: SubmissionKind, context: APIContext) {
  const { request } = context;
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  try {
    const config = serverConfig();
    const origin = request.headers.get('origin');
    const allowed = new Set([config.origin]);
    if (import.meta.env.DEV && ['localhost', '127.0.0.1'].includes(context.url.hostname)) allowed.add(context.url.origin);
    if (!origin || !allowed.has(origin) || request.headers.get('sec-fetch-site') === 'cross-site') return json({ error: 'origin_not_allowed' }, 403);
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return json({ error: 'unsupported_content_type' }, 415);
    let ip = 'unknown';
    try { ip = context.clientAddress; } catch { /* Missing addresses share a conservative bucket. */ }
    const rate = limiter.take(`${kind}:${clientKey(ip)}`, kind === 'booking' ? 6 : kind === 'contact' ? 8 : 5);
    if (!rate.allowed) return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(rate.retryAfter) });
    const parsed = schemas[kind].safeParse(await limitedJson(request));
    if (!parsed.success) return json({ error: 'invalid_fields', fields: [...new Set(parsed.error.issues.map(issue => String(issue.path[0] || 'form')))] }, 400);
    if (parsed.data.website) return json({ error: 'invalid_request' }, 400);
    const result = await saveSubmission(kind, parsed.data, ip);
    return json({ saved: true, ...result, confirmed: false }, 201);
  } catch (error) {
    if (error instanceof SubmissionError) return json({ error: error.code }, error.status);
    // Never include payloads, provider errors, file paths or credentials in responses or logs.
    return json({ error: 'temporarily_unavailable' }, 503);
  }
}
