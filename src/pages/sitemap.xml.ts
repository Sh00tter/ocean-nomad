import type { APIRoute } from 'astro';
import { siteUrl } from '../lib/config';
import { pages, pathFor } from '../lib/routes';
export const prerender = true;
export const GET: APIRoute = () => {
  const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const entries = (['en', 'fr'] as const).flatMap(lang => pages.map(page => `<url><loc>${escape(new URL(pathFor(page, lang), siteUrl).href)}</loc>${(['en', 'fr'] as const).map(alternate => `<xhtml:link rel="alternate" hreflang="${alternate}" href="${escape(new URL(pathFor(page, alternate), siteUrl).href)}" />`).join('')}</url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
