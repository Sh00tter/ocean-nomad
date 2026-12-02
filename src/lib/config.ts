const suppliedUrl = import.meta.env.PUBLIC_SITE_URL || 'http://localhost:3000';
const parsedUrl = new URL(suppliedUrl);
if (!['http:', 'https:'].includes(parsedUrl.protocol) || parsedUrl.username || parsedUrl.password) throw new Error('PUBLIC_SITE_URL must be an HTTP(S) origin.');
export const siteUrl = parsedUrl.origin;
export const productionDomain = parsedUrl.protocol === 'https:' && !['localhost', 'example.com'].includes(parsedUrl.hostname);
const phone = (import.meta.env.PUBLIC_WHATSAPP_NUMBER || '').replace(/[+\s()-]/g, '');
export const whatsappUrl = /^\d{8,15}$/.test(phone) ? `https://wa.me/${phone}` : '';
const email = import.meta.env.PUBLIC_CONTACT_EMAIL || '';
export const contactEmail = /^[^\s<>@\r\n]+@[^\s<>@\r\n]+\.[^\s<>@\r\n]+$/.test(email) ? email : '';
export const directBookingUrl = (() => {
  try {
    const value = new URL(import.meta.env.PUBLIC_DIRECT_BOOKING_URL || '');
    return value.protocol === 'https:' && !value.username && !value.password ? value.href : '';
  } catch { return ''; }
})();
export const turnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '';
export const structuredData = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
