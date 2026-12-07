# Verification performed

Latest verification: 7 December 2026 (Africa/Casablanca); earlier checks are dated below. Dependency installation and the first design checks began on 2 December. Environment: Windows PowerShell, Node 24.13.0, npm 11.6.2.

## Magic Bay and Reef Point surf shops follow-up

Verified on 7 December 2026 after adding the two owner-confirmed shops:

- `npm run check` passed catalogue validation with zero Astro/TypeScript errors, warnings or hints. Production build succeeded and all 34 existing tests passed. No dependencies changed.
- Production-browser checks passed Home, Surf and About in both languages at 320, 390, 768 and 1280 pixels: 24 successful page/viewport checks, one H1 per page, both shop names present, updated descriptions, no horizontal overflow, no broken loaded images and no browser errors.
- The French homepage shop link reached `/fr/surf#magic-bay`; the equipment contact link reached `/fr/a-propos#contact`. Both anchor targets exist.
- Inspected desktop and 320-pixel French mobile screenshots of the new shop section. The section uses static text and decorative SVG boards, without implying that stock photography depicts the shops.
- SEO reports were regenerated for all 12 pages. `git diff --check` passed. Shop addresses, hours, photographs, prices and sales/rental terms remain owner-dependent; no programme approval flags were changed.

Ignored artifacts are in `output/playwright/surf-shops-checks.js`, `surf-shops-desktop.png` and `surf-shops-fr-mobile.png`. No live deployment or ranking measurement was performed.

## Descriptive image filename follow-up

Verified on 7 December 2026:

- Renamed 33 source photographs, 165 responsive WebP files and one branded social image. SHA-256 verification confirmed all 199 image files retained exactly the same bytes. `npm run images` reported zero generated and 165 reused outputs from 33 sources.
- Catalogue checks and Astro/TypeScript diagnostics passed with zero errors, warnings or hints. The production build succeeded and all 34 tests passed using the renamed photo keys and URLs.
- All 166 optimized-image/social-card URLs returned HTTP 200 and an image content type from the production preview server.
- Browser checks passed all 12 EN/FR pages at 320 and 390 pixels, with one H1 per page, no broken loaded images, no page overflow and no browser errors. French booking room preference restoration remained functional.
- The optional stock downloader exited without downloading or rewriting provenance when all nine source files were present. It now reads the current names/URLs from `docs/photo-sources.json`.
- Source and component references were checked for old room asset names and the old social URL. `git diff --check` passed. No dependencies, image pixels or live hosting settings changed.

The guarded rename plan and byte-check CSV are ignored artifacts in `output/image-filename-update/`. SEO guidance and the applied examples are in [keyword-research.md](keyword-research.md). No live image rankings or traffic gains were measured.

## Keyword research and website copy follow-up

Verified on 7 December 2026 after applying researched Imsouane, Taghazout and Morocco surf themes:

- `npm run check` passed catalogue validation and reported zero Astro/TypeScript errors, warnings or hints.
- Production build succeeded. All 34 existing tests passed against the final build after adjusting the comparison table for narrow screens. No dependencies were changed. The earlier project review on this date also returned zero npm audit vulnerabilities.
- Browser checks against production passed all 12 pages at 320 and 390 pixels: HTTP 200, one H1, no page overflow, no broken loaded images and no browser errors. Existing French booking room preference restoration also passed.
- The new static comparison on both Surf pages fit 320, 390, 768 and 1280 pixels without table overflow. The initial mobile layout required horizontal scrolling; it was changed to fit both destination columns and rechecked. Both homepage hero headings were checked at 320 pixels and were not clipped.
- The French homepage comparison link reached `/fr/surf#imsouane-or-taghazout`; a native FAQ opened and showed its answer. Desktop and French mobile screenshots of the hero and comparison were inspected. Artifacts remain ignored under `output/playwright/seo-keywords-*`.
- Regenerated the metadata reports and verified 12 unique CSV routes, current metadata and local documentation links. `git diff --check` passed.

Research sources and applied keywords are recorded in [keyword-research.md](keyword-research.md). No domain, live indexing, search-volume dataset, ranking, organic traffic or live-service delivery was verified by this content change. Owner approval of programme details remains outstanding.

## Animated coastal map follow-up

Verified on 4 December 2026:

- `npm run check`: content validation passed; zero Astro/TypeScript errors, warnings or hints.
- `npm test`: successful production build; all 34 existing tests passed. No dependencies changed.
- Playwright verified all five selectable destinations and matching details/map links, native keyboard arrow selection, pause/resume for waves and marker ripples, and reduced-motion behavior. Selection also worked in a JavaScript-disabled browser context.
- All six map pages (Home, Surf and About in EN/FR) fit 320, 390, 600, 768, 1024 and 1440-pixel viewports with no clipped spot labels or horizontal page overflow. A French label initially clipped at 320 pixels; the shorter label passed the repeated checks.
- Repeated the browser checks against the final production preview with its normal enforced CSP. Markers use compiled CSS rather than inline style attributes. No console or page errors were recorded.
- Inspected desktop and French mobile screenshots. These are in ignored `output/playwright/coast-map-desktop.png` and `coast-map-fr-mobile.png`; the repeatable browser check is `coast-map-checks.js` in the same folder.

The [regional tourism guide](https://explore-agadirsoussmassa.com/en/circuit-surf-trip-in-the-souss-massa/) supports the destination descriptions. This illustrated map is explicitly not to scale; it does not give a villa location, verified road directions, travel times or live surf conditions. Google Maps links search for the named destination.

## Villa-room photographs and animation follow-up

Verified on 3 December 2026 after importing 24 owner-supplied photos from five room folders:

- Inspected contact sheets for all 41 source images and selected 24 room, detail, bathroom and balcony views. Source files were copied without modification. Capacities, rates and private/shared bathroom arrangements were not inferred.
- `npm run check`: catalogue validation and Astro/TypeScript diagnostics passed without errors, warnings or hints.
- `npm test`: successful production build, 34 passing tests, 0 failures. After the final mobile-tab visibility change, rebuilt and reran `npx tsx --test tests/*.test.ts`: all 34 passed. Route tests now check every room and cover photo in initial HTML, and the persisted booking test uses the added `room-5` ID.
- `npm run images`: 111 new outputs were generated on first import; subsequent builds reused all 165 WebP outputs from 33 source photographs.
- Playwright passed against the development server and the final production preview with its normal CSP: five room tabs and correct photo sets; photo-specific EN/FR descriptions; three visible detail lines per room; matching enquiry links; keyboard tab wrapping/Home; photo arrows/thumbnails/wrapping; full-screen navigation/Escape/focus return; retained selected room in language links and homepage deep links.
- A mobile browser context with touch enabled passed gallery swipes using dispatched touch events, tap controls, French copy, booking-summary preference, horizontal overflow checks and active-tab visibility. Reduced-motion emulation disabled photo animation.
- A JavaScript-disabled production context displayed all five rooms and 24 native image links. An initial fallback issue with Tailwind's important hidden rule was fixed and rechecked under the production CSP.
- Desktop and French mobile screenshots were inspected. No browser page or console errors occurred in the successful production check. `git diff --check` passed. No dependencies changed.

Ignored artifacts are in `output/room-review/` and `output/playwright/villa-checks.js`, `villa-rooms-desktop.png`, `villa-rooms-fr-mobile.png`, `villa-preview-fr-mobile.png`. These checks do not establish live availability, pricing or a deployed business launch.

## Catalogue follow-up

Reverified on 3 December 2026 after moving the room/programme catalogue into JSON and connecting optional approved details and per-photo descriptions:

- `npm run check`: content validation succeeded; 0 Astro/TypeScript errors, warnings or hints.
- `npm test`: images reused, content validation succeeded, production build succeeded, 34 tests passed and 0 failed.
- New tests reject duplicate IDs, missing translations, unknown fields, invalid amounts/capacities, missing price bases and missing photo references. They render test-only programme fixtures in both languages, checking that approved prices/inclusions appear and unapproved additional facts do not appear in the component content. Separate gallery fixtures check image descriptions and illustration warnings. These fixture prices are not business data and were never added to the website catalogue.
- Production-browser regression checks passed: all 12 mobile layouts; programme filtering/currency links; keyboard gallery/focus; marquee pause/reduced motion; blocked storage; actual booking/contact/newsletter preview submissions. No browser page or console errors were observed.
- Additional browser checks passed in English and French for individual image descriptions through thumbnail/keyboard changes, retained stock-photo warnings, all three programme categories and programme/currency links reaching the form and live summary. Inspected a French mobile room screenshot.
- `git diff --check` passed. Searched generated client JavaScript for Zod implementation markers and found none; catalogue schema validation stays in development/build tooling. No dependencies changed and the initial audit was not repeated.

Artifacts remain in ignored `output/playwright/`: `catalog-checks.js`, `catalog-room-fr-mobile.png` and the existing regression script/screenshots. No owner-approved photos, real rates or contact details were supplied. No live emails, real Turnstile challenges, hosting or custom domain were configured or verified.

## Booking-form follow-up

Reverified on 3 December 2026 after adding the stay summary, shared date-picker bounds, field feedback and submission retry improvements:

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm test`: successful production build and 29 passing tests. After the final browser event typing fix, rebuilt with `npm run build` and reran `npx tsx --test tests/*.test.ts`: 29 passed, 0 failed.
- New tests cover calendar-night counts through leap days and clock changes, the one-night/60-night/two-year boundaries, picker/validator agreement, and filtering untrusted field names before showing local translated feedback.
- Playwright against the production preview verified live EN/FR summaries, singular/plural copy, room/programme/currency selections, blocked session storage, invalid and changed date ranges, native date limits, accessible server field errors, focus return to the rejected phone field and corrections without clearing guest details.
- The browser saved an actual enquiry upstream, deliberately discarded its response, retried using the same request ID and received the original reference. Controls were disabled while the response was pending. A simulated HTTP 503 displayed service feedback without blaming guest fields or clearing their details.
- A separate browser check verified that editing an enquiry after a failed attempt creates a new request ID, while a subsequent unchanged retry keeps that ID.
- Actual French booking and contact submissions succeeded. Booking/contact pages in both languages fit a 390-pixel viewport. Inspected desktop and French mobile summary screenshots.
- No unexpected JavaScript page errors. Browser network errors were expected for deliberately invalid requests, the aborted response and the simulated HTTP 503.
- `git diff --check`: no whitespace errors. No dependencies changed; the initial audit below was not repeated for this follow-up.

Ignored local artifacts: `output/playwright/booking-checks.js`, `retry-edit-check.js`, `stay-summary-desktop.png`, `stay-summary-fr-mobile.png` and preview JSONL submissions. No live email, real Turnstile challenge or deployment was added or verified in this follow-up.

## Automated checks

The following table records the initial implementation session, before the booking-form follow-up above.

| Command | Observed result |
| --- | --- |
| `npm run check` | 0 errors, 0 warnings, 0 hints |
| `npm test` | Production build succeeded; 26 tests passed, 0 failed |
| `npm audit --json` | 0 reported vulnerabilities across all severity levels |
| `npm run images` during build | 0 regenerated, 54 existing WebP outputs reused from 9 source images |
| `git diff --check` | No whitespace errors |

Tests run a real built Node server using an ephemeral port and isolated storage under `output/tests/`. The suite checks:

- All 12 public routes, initial HTML language, unique titles/descriptions, one H1, canonical/alternate links and structured data.
- Sitemap page count, robots, legacy language redirects, unknown routes, inaccessible private files and method restrictions.
- Production security headers/CSP and HTTPS-configured HSTS generation.
- Origin/content-type checks, strict schemas, dates, IDs, consent, control/header injection, honeypot and declared/streamed payload limits.
- Actual JSONL persistence, separate submission files, concurrent deduplication, idempotency conflicts and per-IP limits with spoofed forwarded headers.
- Generic failure when storage cannot be written; no false success or notification when persistence fails.
- Escaped email templates, preservation after mocked email failure, and mocked Turnstile success/hostname/action checks.

An initial API test expected HTTP 415 for a text/plain POST; Astro rejected it earlier with its CSRF guard. The assertion accepts either rejection. No protection was disabled.

## Browser checks

Playwright CLI was used against the production server at `http://127.0.0.1:3100`. Checks completed without page or console errors:

- Desktop homepage and 390 × 844 mobile layouts; all 12 routes checked for horizontal overflow after fonts loaded.
- EN → FR booking navigation retained valid room, programme and currency query parameters.
- Programme filtering displayed one matching programme; EUR selection propagated to its booking link.
- Room lightbox opened, advanced with ArrowRight, closed with Escape and restored focus to its trigger.
- Experience gallery pause control and reduced-motion CSS behaviour.
- Blocked sessionStorage did not prevent form use; invalid package IDs were rejected and valid room/currency choices remained available.
- Booking inquiry, contact and newsletter submitted successfully through their actual browser forms, with email/Turnstile disabled. Booking success explicitly said the reservation was unconfirmed.

Browser checks exposed delayed hydration on a fast first click. Room galleries and programme filters now hydrate on browser idle. The moving gallery, contact form and newsletter warm up near the viewport. The updated production build was checked again.

Local screenshots and the browser-check script are in ignored `output/playwright/`: `home-desktop.png`, `home-mobile.png`, `home-fr-mobile.png`, `booking-fr-mobile.png`, `gallery-desktop.png`, and `browser-checks.js`. They are review artifacts, not published site assets.

## Not verified

No real Resend delivery or live Cloudflare challenge was tested because service credentials were not supplied. No hosting account was provisioned, DNS changed, deployed HTTPS certificate checked, persistent host disk restarted, paid keyword tool queried, Lighthouse score recorded or field Core Web Vitals measured. The Render blueprint was prepared from current official documentation but has not been deployed or validated against an authenticated Render account.

Passing these checks does not establish a completed business launch. Replace and approve the marked content, configure external services and follow [deployment.md](deployment.md) for the remaining live checks.
