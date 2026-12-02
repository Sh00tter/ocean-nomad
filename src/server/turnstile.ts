import { serverConfig } from './config';
import type { SubmissionKind } from './validation';
export async function verifyTurnstile(token: string, ip: string, kind: SubmissionKind, fetcher: typeof fetch = fetch) {
  const { secretKey, hostname } = serverConfig();
  if (!secretKey) return true;
  if (!token) return false;
  try {
    const response = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ secret: secretKey, response: token, remoteip: ip, idempotency_key: crypto.randomUUID() }), signal: AbortSignal.timeout(7000) });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true && result.hostname === hostname && result.action === kind;
  } catch { return false; }
}
