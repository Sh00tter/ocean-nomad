import { defineMiddleware } from 'astro:middleware';
import { languageRedirect } from './lib/routes';
export const onRequest = defineMiddleware(async (context, next) => {
  if (!context.isPrerendered) {
    const target = languageRedirect(context.url);
    if (target && ['GET', 'HEAD'].includes(context.request.method)) return context.redirect(target, 308);
  }
  return next();
});
