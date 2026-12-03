import type { Lang } from './routes';

export const formatMAD = (amount: number, lang: Lang) => new Intl.NumberFormat(lang === 'fr' ? 'fr-MA' : 'en-GB', { style: 'currency', currency: 'MAD', maximumFractionDigits: 2 }).format(amount);
