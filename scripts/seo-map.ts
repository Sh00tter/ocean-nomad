import { writeFile, mkdir } from 'node:fs/promises';
import { metadata } from '../src/data/site';
import { pages, pathFor, type Lang, type Page } from '../src/lib/routes';
const keywords = {
  en: { home: 'surf camp Imsouane; surf camp Morocco; Morocco surf holiday', accommodation: 'accommodation Imsouane; surf villa Imsouane; rooms Imsouane', surf: 'Magic Bay surf shop; Reef Point surf shop; surfboards and equipment; surf lessons Imsouane; beginner surf lessons Imsouane; Imsouane longboard; Imsouane or Taghazout; surf trip Morocco', activities: 'things to do in Imsouane; Imsouane activities', about: 'Ocean Nomad Imsouane; Ocean Nomad contact; how to get to Imsouane', book: 'Ocean Nomad booking; Imsouane surf stay enquiry' },
  fr: { home: 'surf camp Imsouane; surf camp Maroc; séjour surf Maroc', accommodation: 'hébergement Imsouane; villa surf Imsouane; chambres Imsouane', surf: 'surf shop Magic Bay; surf shop Reef Point; planches et matériel de surf; cours de surf Imsouane; cours de surf débutant Imsouane; longboard Imsouane; Taghazout ou Imsouane; surf trip Maroc', activities: 'que faire à Imsouane; activités Imsouane', about: 'Ocean Nomad Imsouane; contact Ocean Nomad; comment aller à Imsouane', book: 'réservation Ocean Nomad; demande séjour surf Imsouane' },
};
const priorities: Record<Page, string> = {
  home: 'Primary camp overview; clear Imsouane introduction; links to rooms and surf; approved differentiators and non-room photos',
  accommodation: 'Keep five real room galleries; confirm names, occupancy, bathroom arrangements, amenities and price basis; useful room comparison',
  surf: 'Owner-confirmed Magic Bay and Reef Point shops with boards/equipment implemented; lesson/longboard planning and destination comparison retained; confirm shop addresses, hours, photos, prices and rental/sales terms separately',
  activities: 'Useful destination guidance; distinguish independent visitor ideas from confirmed services; verify operators, transport and availability',
  about: 'Official contact details and exact property location; owner/team story; dated travel sources and approved privacy notice',
  book: 'Clear enquiry process; dates and selected room/programme; approved terms and privacy; no confirmation claim',
};
// Equal current/proposed values are implemented; differing values are recommendations.
// This script writes reports and does not change site copy.
const proposedHeadings: Record<Lang, Record<Page, string>> = {
  en: { home: metadata.en.home.h1, accommodation: metadata.en.accommodation.h1, surf: metadata.en.surf.h1, activities: metadata.en.activities.h1, about: 'Ocean Nomad, Imsouane.', book: 'Plan your Imsouane stay.' },
  fr: { home: metadata.fr.home.h1, accommodation: metadata.fr.accommodation.h1, surf: metadata.fr.surf.h1, activities: metadata.fr.activities.h1, about: 'Ocean Nomad, Imsouane.', book: 'Préparez votre séjour à Imsouane.' },
};
const links: Record<Page, Page[]> = { home: ['surf', 'accommodation', 'activities', 'about', 'book'], accommodation: ['book', 'surf', 'about'], surf: ['book', 'activities', 'accommodation'], activities: ['surf', 'book', 'about'], about: ['book', 'surf', 'accommodation'], book: ['surf', 'accommodation', 'about'] };
const rows = (['en', 'fr'] as const).flatMap(lang => pages.map(page => ({ lang, url: pathFor(page, lang), intent: page === 'book' ? 'Transactional enquiry' : page === 'activities' || page === 'about' ? 'Informational / navigational' : 'Commercial investigation', keywords: keywords[lang][page], priorities: priorities[page], links: links[page].map(p => pathFor(p, lang)).join('; '), currentTitle: metadata[lang][page].title, proposedTitle: metadata[lang][page].title, currentDescription: metadata[lang][page].description, proposedDescription: metadata[lang][page].description, currentH1: metadata[lang][page].h1, proposedH1: proposedHeadings[lang][page] })));
await mkdir('docs', { recursive: true });
const quote = String.fromCharCode(34);
const csv = (value: string) => quote + value.replaceAll(quote, quote + quote) + quote;
await writeFile('docs/seo-map.csv', '\uFEFF' + [Object.keys(rows[0]).map(csv).join(','), ...rows.map(row => Object.values(row).map(csv).join(','))].join('\n') + '\n');
const research = [
  '# Ocean Nomad SEO map',
  '',
  'Research reviewed: 7 December 2026 (Africa/Casablanca). Current title, description and H1 values reflect the applied keyword pass in the repository, not a live Google listing. Matching current/proposed fields are implemented; different proposed headings remain recommendations. Owner approval is still needed for service details.',
  '',
  'Read [the SEO strategy](seo-strategy.md) for priorities, content briefs, the launch checklist and measurement plan. Regenerate these Markdown/CSV reports with `npx tsx scripts/seo-map.ts` after metadata changes.',
  '',
  'The [keyword research and implementation record](keyword-research.md) explains the Imsouane, Taghazout and Morocco clusters, their intent and the copy changes.',
  '',
  '## Research and limits',
  '',
  'English/French search samples and the first-party pages below suggest distinct camp, lesson/package and accommodation needs. This is a qualitative inference, not a search-volume study or a ranking audit. Home owns the main camp topic with Morocco surf holiday context; Surf owns lesson planning, longboard and the Imsouane-or-Taghazout comparison. Taghazout is a comparison destination, not Ocean Nomad’s address. Lesson planning copy does not promise approved instruction. No volume, difficulty or ranking forecasts are supplied.',
  '',
  'Primary sources reviewed:',
  '',
  '- [N’tona Surf Camp](https://ntonasurfcamp.com/): English camp, lessons and accommodation vocabulary.',
  '- [Olas French site](https://olassurfmorocco.com/fr/): camp overview and separate stay/yoga offers.',
  '- [The Little Kasbah programmes](https://www.thelittlekasbah.com/surf-camp-imsouane): concrete package and room information.',
  '- [Surf Berbere](https://surfberbere.com/): Taghazout surf camp and Morocco surf holiday vocabulary.',
  '- [Agadir Souss Massa regional surf guide](https://explore-agadirsoussmassa.com/en/circuit-surf-trip-in-the-souss-massa/): destination and spot context for the comparison.',
  '- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions): reciprocal language alternates.',
  '- [Google: title links](https://developers.google.com/search/docs/appearance/title-link): unique descriptive titles.',
  '- [Google: noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing): robots blocking alone does not guarantee exclusion from search.',
  '',
  'Competitor information informs search intent only. No competitor prices, amenities or testimonials were copied into Ocean Nomad content.',
  '',
  'Owner-confirmed update, 7 December 2026: Magic Bay and Reef Point are Ocean Nomad’s two surf shops with a wide selection of surfboards and equipment. These names and facts now appear on Home, Surf and About in both languages. Shop addresses, hours, prices and rental/sales terms have not been supplied; programme approval remains separate.',
  '',
  '## Implementation',
  '',
  'Every public page has one H1, unique metadata, a canonical URL, EN/FR/x-default alternates, Open Graph/Twitter metadata and BreadcrumbList. LodgingBusiness includes only the supplied name and Imsouane/Morocco locality, with no invented rates, reviews, street address or coordinates. The sitemap contains 12 pages. Booking queries canonicalize to the base page. Unknown pages return HTTP 404.',
  '',
  'With the current local configuration, HTML includes noindex and robots disallows crawling. Setting PUBLIC_SITE_URL to a non-placeholder HTTPS origin enables crawling/indexing directives at build time; this is not an owner-content approval gate. Follow the strategy before a public deployment. Search Console access, real-domain indexing and field performance have not been verified.',
  '',
].join('\n');
const details = rows.map(row => `### ${row.lang.toUpperCase()} ${row.url}\n\n- Intent: ${row.intent}\n- Keywords: ${row.keywords}\n- Priorities: ${row.priorities}\n- Internal links: ${row.links}\n- Current title: ${row.currentTitle}\n- Proposed title (retained): ${row.proposedTitle}\n- Current description: ${row.currentDescription}\n- Proposed description (retained): ${row.proposedDescription}\n- Current H1: ${row.currentH1}\n- Proposed H1 (${row.currentH1 === row.proposedH1 ? 'implemented' : 'not applied'}): ${row.proposedH1}\n`).join('\n');
await writeFile('docs/seo-map.md', research + '\n' + details);
console.log(`SEO map written for ${rows.length} pages.`);
