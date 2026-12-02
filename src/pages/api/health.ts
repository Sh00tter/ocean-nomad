import type { APIRoute } from 'astro';
import { storageDirectory } from '../../server/persistence';
import { serverConfig } from '../../server/config';
import { json } from '../../server/handler';
export const prerender = false;
export const ALL: APIRoute = async ({ request }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'method_not_allowed' }, 405, { Allow: 'GET, HEAD' });
  try {
    await storageDirectory();
    const { siteKey } = serverConfig();
    return json({ status: 'ok', turnstile: siteKey ? { siteKey } : null });
  } catch { return json({ status: 'unavailable' }, 503); }
};
