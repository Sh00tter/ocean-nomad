# Ocean Nomad SEO strategy

Reviewed 7 December 2026, Africa/Casablanca. Scope: the existing 12 English/French pages. This is a working plan for the owner and developer; it does not publish content or configure external accounts.

Keyword implementation follow-up: the owner subsequently asked to research and use Imsouane, Taghazout and surf terms. Home, Accommodation, Surf and Activities now have updated bilingual metadata/headings and relevant introductions. Surf includes a sourced Imsouane-or-Taghazout comparison and lesson/longboard planning answers; Home links to it. See [the research and implementation record](keyword-research.md). These copy changes do not approve the provisional surf offers or enable live indexing.

## Goal and immediate priority

Attract travellers looking for an Imsouane surf stay, help them compare the actual rooms and approved offers, and turn relevant visits into qualified enquiries. A saved enquiry is not a confirmed booking.

Start with the existing commercial pages. Five real room galleries are already available; the biggest content gaps are room capacity/bathroom details, the actual surf offer, official contact/location information and booking terms. Use those facts to make the pages useful before commissioning a large blog or paying for traffic. See [the owner checklist](content-needed.md).

## Evidence and limits

Research included English searches for surf camps, lessons and accommodation in Imsouane, and French searches for surf camps, cours de surf and hébergement. Search results vary by location and time. No owner domain, Search Console data, search-volume tool or conversion baseline was available; priorities below are editorial judgments, not measured demand or difficulty scores.

First-party sites reviewed on this date:

| Source | Observed approach | Implication for Ocean Nomad |
| --- | --- | --- |
| [N’tona](https://ntonasurfcamp.com/) | Camp overview links to accommodation and surf packages | Make the homepage a clear introduction and route visitors to the relevant detail page |
| [Olas, French](https://olassurfmorocco.com/fr/) | Distinct stay and surf/yoga offer navigation | Describe the difference between approved offers clearly in both languages |
| [The Little Kasbah](https://www.thelittlekasbah.com/surf-camp-imsouane) | Package inclusions and room options are explicit | Answer comparison questions with verified facts and a clear price basis when supplied |

These observations suggest that offer clarity should take priority over extra generic destination copy. They do not prove why competitors rank. Their facilities, qualifications, prices and inclusions are not Ocean Nomad facts.

## Page and keyword ownership

Each pair serves the same need in the visitor's language. These are candidate targets; lesson, beginner, package and yoga terms apply only when the owner confirms the service. Do not create near-identical pages for spelling variants or every keyword.

| EN / FR pages | Primary EN / FR topic | Visitor question | Next step |
| --- | --- | --- | --- |
| `/` · `/fr` | surf camp Imsouane · surf camp Imsouane | What is Ocean Nomad and is this stay for me? | Rooms or surf details |
| `/accommodation` · `/fr/hebergement` | accommodation Imsouane · hébergement Imsouane | Which room fits my group? | Enquiry with room selected |
| `/surf` · `/fr/surf` | surf lessons Imsouane · cours de surf Imsouane | What lessons or programmes can I actually book? | Enquiry with programme selected |
| `/activities` · `/fr/activites` | things to do in Imsouane · que faire à Imsouane | What else can I do during a stay? | Relevant stay or surf page |
| `/about` · `/fr/a-propos` | Ocean Nomad Imsouane · contact Ocean Nomad | Who runs it, where is it, and how do I contact them? | Contact or stay enquiry |
| `/book` · `/fr/reservation` | Ocean Nomad booking · réservation Ocean Nomad | How do I request my dates? | Saved enquiry; owner follow-up |

Home is the main camp overview, with Morocco surf holiday context; Surf explains lesson planning and programmes in depth and helps visitors comparing Imsouane with Taghazout. Accommodation owns room comparisons. Broad terms such as “surf retreat Morocco” remain future opportunities after a real retreat offer exists. Use the [12-page metadata map](seo-map.md) and [CSV](seo-map.csv) for supporting terms and current/proposed copy.

## Content work in priority order

| Priority | Work | Required facts and completion check |
| --- | --- | --- |
| P0 | Complete Accommodation in EN/FR | Confirm each room's name, beds, capacity, bathroom arrangement, amenities and accessibility facts. Keep the 24 supplied photographs. Add a comparison table and approved price basis or a clear quote process. Do not infer occupancy or private bathrooms from images |
| P0 | Complete Surf in EN/FR | Confirm lesson availability, levels served, instructor qualifications, session duration, group sizes, equipment, language, package inclusions/exclusions and price basis. Remove or retain concept labels according to actual approval |
| P0 | Complete About and Book | Official name/contact, exact location, real owner/team story, enquiry process, booking/cancellation terms and approved privacy notice. Claims must match the operator's actual process |
| P1 | Clarify the homepage | State the offering and Imsouane location near the top; link to rooms and surf using descriptive text. Retain the editorial design. Add approved reasons to choose the villa; use real shared-space/team/surf photography as supplied |
| P1 | Improve headings and page answers | Location-specific H1s are now implemented for Home, Accommodation, Surf and Activities. About/Book proposals remain unapplied. Use natural wording, not repeated exact phrases. Titles should describe the actual page; Google may choose different result titles. [Google title guidance](https://developers.google.com/search/docs/appearance/title-link) |
| P1 | Make Activities useful | Separate confirmed Ocean Nomad services from independent visitor ideas. Explain practical arrangements only when verified. Add original local photographs and first-hand notes with review dates |

Questions worth answering visibly on the relevant page: shared versus private room; bathrooms; what's included in a programme; who a lesson suits; whether equipment or transfers are included; how an enquiry becomes a confirmed stay. An owner-approved answer is required for each. Useful answers do not require adding FAQ structured data.

## Initial guide briefs

Publish these only after the commercial pages are ready and there is original material to contribute. Begin with one bilingual guide, then choose the next from actual visitor questions and Search Console data. No new guide routes have been created.

| Order | EN / FR brief | Evidence needed | Link destination |
| --- | --- | --- | --- |
| 1 | Choosing a room for your Imsouane stay / Choisir sa chambre à Imsouane | Owner-confirmed room comparison, actual photos, bathroom and group details; start as a section on Accommodation | Room enquiry links |
| 2 | Planning your first surf lessons in Imsouane / Préparer ses premiers cours de surf à Imsouane | Named qualified instructor input, actual lesson process and equipment; conditions assessed locally, no “always safe” claims; start as a section on Surf | Approved programmes and booking |
| 3 | Getting to Imsouane from Agadir or Essaouira / Rejoindre Imsouane depuis Agadir ou Essaouira | Current operator/official transport sources, owner-confirmed arrival instructions, checked dates; no invented fares or journey times; expand About's travel section first | Location/contact and booking |

Create a standalone EN/FR guide pair later only if it answers a distinct need in sufficient depth. Include an author or local reviewer where appropriate, original evidence, descriptive image text and a useful onward link. This follows [Google's people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

## Technical launch checklist

The current code already provides static page HTML, unique titles/descriptions, canonicals, reciprocal language alternatives, a 12-page sitemap, real 404 responses and responsive local images. The 7 December project check passed the production build and 34 tests; no live-domain crawl, Search Console account or field Core Web Vitals was checked.

Before requesting indexing:

1. Finish owner-approved content and a working enquiry delivery/review process. Set the chosen final HTTPS origin in `PUBLIC_SITE_URL` **before building**, then rebuild. Keep runtime and build origins aligned. Canonicals, language links, social images, sitemap and robots must all use that origin.
2. Review indexing deliberately. Current `productionDomain` logic in `src/lib/config.ts` removes noindex for a non-placeholder HTTPS origin; it does not check content approval. Local pages currently have noindex plus `Disallow: /`. For a public staging host, use access protection or implement an explicit staging/indexing setting before exposing it. A robots block alone cannot guarantee exclusion, and Google cannot see noindex on blocked pages. [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
3. On the approved live site, verify crawl access to the public pages, CSS and images; absence of accidental noindex; correct 200/404 responses; and redirects to one HTTPS hostname. Keep API endpoints out of search.
4. Verify that each language page references itself and its equivalent in the other language, with the correct canonical for its own URL. Keep both translations complete. The existing HTML and sitemap alternates must remain consistent. [Google localized-page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)
5. Inspect `room`, `package` and currency query URLs: their canonical stays the relevant base page. Do not list query variations as separate sitemap entries. Keep real room anchor links and native internal links.
6. Validate the existing structured data. Add address, telephone, official profiles and other business facts only after approval and when visible on the site. Do not invent ratings, availability or offers. A valid schema block does not by itself establish rich-result eligibility.
7. Measure the deployed Home, Accommodation, Surf and Book pages on mobile with PageSpeed Insights; check both languages when layouts differ. Investigate loading, interaction and layout issues. Aim for LCP at most 2.5 s, INP at most 200 ms and CLS at most 0.1 in field data; these are targets, not scores already achieved. A lab score is not field data. [Google Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals)
8. Verify ownership in Google Search Console, submit the final `/sitemap.xml`, and inspect representative URLs in both languages. Resolve excluded pages according to the reported reason. Sitemap submission helps discovery and does not guarantee indexing. [Google Search Console guidance](https://developers.google.com/search/docs/monitor-debug/search-console-start)

Deployment details are in [deployment.md](deployment.md). No domain settings, index directives, hosting resources or external accounts were changed for this strategy.

## Local discovery and reputation

Once the business model and address are confirmed, check eligibility before creating or claiming a Google Business Profile. Google requires in-person customer contact during stated hours; individual holiday rental properties are listed as ineligible. Eligibility for an operating surf camp or staffed lodging business must be checked against its real operation. [Google eligibility rules](https://support.google.com/business/answer/13763036?hl=en)

For an eligible business, use its actual name, accurate map pin, appropriate category, contact details, hours and original photos. Keep those facts consistent with the website. Google's local guidance considers relevance, distance and prominence; distance is not something website copy can remove. [Business representation rules](https://support.google.com/business/answer/3038177?hl=en), [local ranking guidance](https://support.google.com/business/answer/7091?hl=en).

Ask actual guests for honest reviews through the owner's normal process. Seek relevant mentions from genuine partners, local tourism organisations and surf/travel publications where there is a real relationship or story. Do not buy link packages or create invented testimonials. Contacting anyone or publishing business listings is a separate owner action; none was done here.

## First 90 days after an approved launch

This is a work schedule, not a ranking promise. If business facts are delayed, complete them before starting the launch clock.

| Period | Owner/developer work | Reviewable output |
| --- | --- | --- |
| Before launch | Approve facts and translations; complete the technical checklist | Ready commercial pages and checked final-domain URLs |
| Days 1–14 | Verify Search Console, submit sitemap, inspect EN/FR URLs, establish measurement; eligible local profile handled by owner | Baseline export, indexing issue list and lead-review process |
| Days 15–30 | Finish the room comparison and lesson answers; improve enquiry links based on visitor questions | One useful bilingual content improvement and verified form flow |
| Days 31–60 | Add the next evidence-backed guide section; obtain real local photos and relevant partner mentions | Updated pages with sources/reviewer and a record of actual mentions |
| Days 61–90 | Compare query/page performance, inspect competing own URLs, revise weak answers and snippets | Prioritised next-month actions based on observed data |

## Measurement and decision rules

| Metric | Source and current baseline | Action |
| --- | --- | --- |
| Important pages indexed, sitemap and crawl issues | Search Console; not available yet | Inspect exclusions and canonical/indexing reasons before writing more pages |
| Non-brand impressions, clicks, CTR and position by query/page | Search Console; not available yet | Compare the same search type, country and device over comparable 28-day periods; separate EN/FR pages and brand queries. Sparse data and seasonality limit conclusions |
| Qualified enquiries and confirmed stays | Owner-reviewed private records; no commercial baseline | Define qualified as a genuine, relevant request the owner can service. Track confirmed stays separately after actual confirmation; exclude tests, spam and retries |
| Organic visit-to-enquiry rate | Not measurable with current implementation | Add privacy-reviewed source/session measurement if wanted. Search Console clicks and total saved enquiries alone cannot establish organic conversion rate |
| Mobile loading, interaction and stability | PageSpeed lab results and Search Console field data when available; unmeasured | Fix the pages/metrics showing a problem. A small new site may have no field dataset yet |

Current forms do not record acquisition source or landing page, and no analytics integration is configured. If analytics is added, count enquiry success only after the API reports `saved: true`; prevent repeated success events for the same submission. Keep names, email, phone, messages and submission references out of analytics. A WhatsApp click is a contact action, not a qualified lead or booking.

Decision rules: impressions without clicks call for checking relevance and snippets; clicks without qualified enquiries call for reviewing offer clarity and the form; multiple own pages appearing for the same query call for checking their intent and internal links before creating another page. Set numerical growth targets after a real baseline exists.
