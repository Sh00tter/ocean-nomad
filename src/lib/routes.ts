import routeMap from '../data/routes.json';
export type Lang = 'en' | 'fr';
export type Page = 'home' | 'accommodation' | 'surf' | 'activities' | 'about' | 'book';
export const routes: Record<Lang, Record<Page, string>> = routeMap;
export const pages = Object.keys(routes.en) as Page[];
export const pathFor = (page: Page, lang: Lang) => routes[lang][page];
export function identifyPath(pathname: string): { page: Page; lang: Lang } | undefined {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  for (const lang of ['en', 'fr'] as const) for (const page of pages) {
    if (routes[lang][page] === normalized) return { lang, page };
  }
}
export function languageRedirect(url: URL): string | undefined {
  const lang = url.searchParams.get('lang');
  const current = identifyPath(url.pathname);
  if (!current || (lang !== 'en' && lang !== 'fr')) return;
  const query = new URLSearchParams(url.searchParams);
  query.delete('lang');
  return pathFor(current.page, lang) + (query.size ? `?${query}` : '');
}
