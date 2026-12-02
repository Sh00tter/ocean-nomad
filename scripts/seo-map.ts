import { writeFile, mkdir } from 'node:fs/promises';
import { metadata } from '../src/data/site';
import { pages, pathFor, type Page } from '../src/lib/routes';
const keywords = {
  en: { home: 'surf camp Imsouane; surf retreat Morocco', accommodation: 'surf villa Imsouane; surf accommodation Imsouane', surf: 'surf lessons Imsouane; surf retreat Morocco; surf camp Imsouane', activities: 'things to do in Imsouane; Imsouane activities', about: 'Ocean Nomad Imsouane; how to get to Imsouane', book: 'Ocean Nomad booking; Imsouane surf stay enquiry' },
  fr: { home: 'surf camp Imsouane; séjour surf Maroc', accommodation: 'hébergement Imsouane; villa surf Imsouane', surf: 'cours de surf Imsouane; stage surf Maroc; surf et yoga Imsouane', activities: 'que faire à Imsouane; activités Imsouane', about: 'Ocean Nomad Imsouane; comment aller à Imsouane', book: 'réservation Ocean Nomad; demande séjour surf Imsouane' },
};
const priorities: Record<Page, string> = {
  home: 'Brand and destination introduction; link to surf and villa; replace stock photos; only owner-provided reviews',
  accommodation: 'Verified room names, occupancy, bathrooms, facilities and real photography; no invented rates',
  surf: 'Verified lesson format, instructor qualifications, equipment, inclusions, schedule and prices; Bay and Cathedral context',
  activities: 'Verified local operators, safety requirements, transport and availability; activity anchor links',
  about: 'Real founders and team, exact address, official contact details, current travel information and completed privacy notice',
  book: 'Clear enquiry process; dates and selected room/programme; approved terms and privacy; no confirmation claim',
};
const links: Record<Page, Page[]> = { home: ['surf', 'accommodation', 'activities', 'about', 'book'], accommodation: ['book', 'surf', 'about'], surf: ['book', 'activities', 'accommodation'], activities: ['surf', 'book', 'about'], about: ['book', 'surf', 'accommodation'], book: ['surf', 'accommodation', 'about'] };
const rows = (['en', 'fr'] as const).flatMap(lang => pages.map(page => ({ lang, url: pathFor(page, lang), intent: page === 'book' ? 'Transactional enquiry' : page === 'activities' || page === 'about' ? 'Informational / navigational' : 'Commercial investigation', keywords: keywords[lang][page], priorities: priorities[page], links: links[page].map(p => pathFor(p, lang)).join('; '), currentTitle: 'None — new project', proposedTitle: metadata[lang][page].title, currentDescription: 'None — new project', proposedDescription: metadata[lang][page].description, currentH1: 'None — new project', proposedH1: metadata[lang][page].h1 })));
await mkdir('docs', { recursive: true });
const quote = String.fromCharCode(34);
const csv = (value: string) => quote + value.replaceAll(quote, quote + quote) + quote;
await writeFile('docs/seo-map.csv', '\uFEFF' + [Object.keys(rows[0]).map(csv).join(','), ...rows.map(row => Object.values(row).map(csv).join(','))].join('\n') + '\n');
const research = [
  '# Ocean Nomad SEO map',
  '',
  'Research date: 2 December 2026. Proposed metadata is implemented in the initial HTML. Current describes the starting state: a new project with no production pages.',
  '',
  '## Research and limits',
  '',
  'A qualitative review of current English and French search results shows separate commercial intent for camps, lessons and accommodation; activity queries ask for destination inspiration. This is an inference from the results, not keyword-volume research. No volume, difficulty or ranking estimates were invented. Supply the real domain and approved content before indexing. Development remains noindex and robots disallows crawling until PUBLIC_SITE_URL uses a real HTTPS domain.',
  '',
  'Primary sources reviewed:',
  '',
  '- [Moroccan National Tourism Office: Imsouane and Atlantic surfing](https://www.visitmorocco.com/sites/default/files/atoms/files/maroc_ocean_wave_20250804_20251103_pbi_en_1.pdf): destination context, not proof of Ocean Nomad services.',
  '- [N’tona Surf Camp](https://ntonasurfcamp.com/): English camp, lessons and accommodation vocabulary.',
  '- [Residence Imsouane programmes](https://residenceimsouane.com/packages): separate surf and yoga programme intent.',
  '- [Olas French site](https://olassurfmorocco.com/fr/): surf camp, hébergement and cours de surf vocabulary.',
  '- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions): reciprocal language alternates.',
  '- [Google: title links](https://developers.google.com/search/docs/appearance/title-link): unique descriptive titles.',
  '',
  'Competitor information informs search intent only. No competitor prices, amenities or testimonials were copied into Ocean Nomad content.',
  '',
  '## Implementation',
  '',
  'Every public page has one H1, unique metadata, a canonical URL, EN/FR/x-default alternates, Open Graph/Twitter metadata and BreadcrumbList. LodgingBusiness includes only the supplied name and Imsouane/Morocco locality, with no invented rates, reviews, street address or coordinates. The sitemap contains 12 pages. Booking queries canonicalize to the base page. Unknown pages return HTTP 404.',
  '',
].join('\n');
const details = rows.map(row => `### ${row.lang.toUpperCase()} ${row.url}\n\n- Intent: ${row.intent}\n- Keywords: ${row.keywords}\n- Priorities: ${row.priorities}\n- Internal links: ${row.links}\n- Current title / description / H1: none (new project)\n- Proposed title: ${row.proposedTitle}\n- Proposed description: ${row.proposedDescription}\n- Proposed H1: ${row.proposedH1}\n`).join('\n');
await writeFile('docs/seo-map.md', research + '\n' + details);
console.log(`SEO map written for ${rows.length} pages.`);
