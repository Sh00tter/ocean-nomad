import path from 'node:path';
export function serverConfig() {
  const site = new URL(process.env.PUBLIC_SITE_URL || import.meta.env?.PUBLIC_SITE_URL || 'http://localhost:3000');
  const siteKey = process.env.PUBLIC_TURNSTILE_SITE_KEY || import.meta.env?.PUBLIC_TURNSTILE_SITE_KEY || '';
  const secretKey = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY || '';
  if (Boolean(siteKey) !== Boolean(secretKey)) throw new Error('incomplete_configuration');
  if (!['http:', 'https:'].includes(site.protocol)) throw new Error('invalid_configuration');
  return { origin: site.origin, hostname: site.hostname, siteKey, secretKey, dataDirectory: path.resolve(process.env.DATA_DIRECTORY || './data') };
}
