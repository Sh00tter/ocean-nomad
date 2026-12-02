import type { APIRoute } from 'astro';
import { productionDomain, siteUrl } from '../lib/config';
export const prerender = true;
export const GET: APIRoute = () => new Response(`User-agent: *\n${productionDomain ? 'Allow: /\nDisallow: /api/' : 'Disallow: /'}\n\nSitemap: ${siteUrl}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
