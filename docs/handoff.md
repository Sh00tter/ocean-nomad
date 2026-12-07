# Ocean Nomad — next session handoff

Saved on 7 December 2026, Africa/Casablanca.

## Resume here

The project is already implemented in `C:\Users\marouan\Documents\ocean nomad`. Continue in this repository; do not recreate the starter. Read the original requirements in [prompt.md](../prompt.md) and the setup guide in [README.md](../README.md).

The latest user request was to add the two owner-confirmed surf shops, Magic Bay and Reef Point, with their wide range of surfboards and equipment. This is implemented on Home, Surf and About in EN/FR, including metadata. The descriptive image filenames and earlier keyword work remain current; see [keyword-research.md](keyword-research.md), the [strategy](seo-strategy.md), [12-page metadata map](seo-map.md) and [CSV](seo-map.csv). Continue in this checkout.

## Latest follow-up: Magic Bay and Reef Point surf shops

- The owner confirmed two surf shops and a wide selection of surfboards and equipment on 7 December. Shared shop data lives in `src/data/surf-shops.ts`; `SurfShops.astro` provides the static bilingual section with decorative surfboard drawings, individual shop anchors and links to the contact section.
- Added a homepage preview, the full section on Surf and a short shop introduction on About in both languages. The old unverified equipment placeholder now reflects the confirmed board/equipment range. Updated the six page descriptions, SEO reports, keyword record and outstanding-content checklist.
- Shop addresses, hours, photographs, prices, brands and sales/rental terms have not been supplied. No specific programme inclusions were inferred. Existing room/programme IDs and approval flags remain unchanged.
- Verification: catalogue/Astro/TypeScript checks passed with zero diagnostics; production build succeeded; all 34 tests passed. Production-browser checks passed all six affected pages at 320, 390, 768 and 1280 pixels, with no horizontal overflow, missing shop names, broken loaded images or browser errors. French homepage-to-shop and shop-to-contact navigation passed. Desktop and French mobile screenshots were inspected.
- Ignored browser artifacts: `output/playwright/surf-shops-checks.js`, `surf-shops-desktop.png` and `surf-shops-fr-mobile.png`. No dependencies or live deployment changed. Keep the user-requested development server running at `http://127.0.0.1:3000`.

## Earlier follow-up: descriptive image filenames

- Renamed 24 real room photos using brand, visible room/detail and confirmed Imsouane location, for example `ocean-nomad-balcony-room-imsouane.jpg`. Nine stock files now describe their subjects with an `illustration` suffix and no unverified location. Desktop originals were not modified.
- Renamed all 165 optimized WebP files while preserving their content hashes and width suffixes. Renamed the branded social card to `ocean-nomad-imsouane-social-card.png` and updated Open Graph/Twitter references and generation. SHA-256 checks verified all 199 renamed image files were byte-for-byte unchanged. `npm run images` reused all 165 outputs, with zero image regeneration.
- Updated catalogue photo keys/room image arrays, homepage/inner-page/marquee/activity references, existing test fixtures and photo provenance. Room and programme IDs remain stable. Accurate bilingual alt text remains in place.
- The optional stock downloader now reads its filename/URL list from `docs/photo-sources.json` and does not overwrite owner-photo provenance. A no-download run with all nine source files present succeeded.
- Verification: catalogue/Astro/TypeScript checks passed with zero errors/warnings/hints; production build succeeded; all 34 tests passed. All 166 generated image/social URLs returned HTTP 200 with an image content type. Browser checks passed all 12 pages at 320/390 pixels without broken loaded images, overflow or browser errors; French booking preference restoration passed. Whitespace check passed. No dependency or live-deployment changes.
- Ignored migration artifacts in `output/image-filename-update/` contain the old/new mapping, guarded PowerShell rename helper and before/after byte-check CSV. They are review artifacts, not part of the build. Future filename changes must update image keys/references and regenerate the manifest; see [editing-content.md](editing-content.md).

## Earlier follow-up: researched keywords applied to the website

- Researched English/French camp, lesson, accommodation, Morocco surf holiday, longboard and Imsouane-versus-Taghazout search themes. First-party camp pages establish offer vocabulary; official regional/ONMT tourism sources establish destination context. Priorities are qualitative; no search volumes or ranking forecasts were claimed.
- Updated six titles, eight descriptions and eight H1s across Home, Accommodation, Surf and Activities in both languages. Home retains the editorial two-line serif hero, now “Surf & stay in Imsouane” / “Surf et séjour à Imsouane”. Added descriptive room/surf links and a homepage destination-comparison link.
- Added static `SurfTripGuide.astro` to both Surf pages at `#imsouane-or-taghazout`: sourced destination table, beginner/longboard planning questions, native FAQ controls and links to rooms/enquiry. Ocean Nomad remains located in Imsouane; no Taghazout property or unapproved service, price or included transfer was claimed. Programme approval notices remain.
- Refreshed the strategy, map generator, both maps and README; added the keyword research record. Matching current/proposed headings are implemented; About/Book heading proposals remain unapplied.
- Verification: content/TypeScript/Astro checks passed; final production build succeeded; all 34 tests passed after the responsive table adjustment; all 12 pages fit 320/390 pixels; comparison tables fit EN/FR at 320/390/768/1280 pixels; hero headings were not clipped at 320 pixels; the French comparison link and FAQ worked. No browser errors. Local docs links and all 12 CSV routes checked; whitespace check passed. Ignored screenshots use `output/playwright/seo-keywords-*`.
- No deployment, indexing submission, analytics or external-account changes. Real service details and launch configuration remain the next owner-dependent work.

## Earlier follow-up: project review and SEO strategy

- Rechecked the project on 7 December: production build succeeded; all 34 tests passed; content validation and Astro/TypeScript reported no errors, warnings or hints; npm audit reported zero vulnerabilities. Browser checks passed all 12 pages at 320 and 390 pixels, plus map selection, room deep links, lightbox keyboard/focus behavior and a French booking room preference. No browser errors were observed. Temporary browser/preview processes were closed.
- Researched current English/French search samples, three first-party camp sites and official Google guidance. `docs/seo-strategy.md` covers page/topic ownership, owner-dependent content, guide briefs, technical launch checks, conditional Business Profile eligibility, a 90-day work schedule and measurement. It makes no volume or ranking forecasts.
- Fixed `scripts/seo-map.ts` so current metadata describes the existing repository rather than saying “None — new project”. Regenerated both maps for all 12 pages, narrowed keyword ownership and proposed clearer local headings. Proposed headings have not been applied to website copy; existing titles/descriptions are retained pending approved service details.
- Validation after the report changes: generator completed, all 12 CSV routes were unique with populated current metadata, local documentation links resolved, `npm run check` passed with zero errors/warnings/hints and `git diff --check` passed. No runtime application code changed for the strategy.
- Current configuration enables indexing directives when `PUBLIC_SITE_URL` becomes a non-placeholder HTTPS origin; this is not an owner-approval gate. Review content and staging access before public deployment. No hosting, indexing submission, analytics, Business Profile or external account changes were made. Acquisition attribution and live field performance remain unmeasured.

## Latest follow-up: animated coastal map

- `CoastMap.astro` draws a simple SVG coastline with Imsouane (Bay and Cathedral), Tamri, Boilers, Taghazout and Tamraght. Native radio controls select bilingual details and a Google Maps search link; no JavaScript, map library or external tiles are needed.
- CSS animates waves and the selected marker. A native checkbox pauses both; reduced motion removes animation. Pin positions use compiled CSS so they work under the production CSP.
- The map is illustrative and explicitly not to scale. Spot descriptions were checked against the [regional tourism surf guide](https://explore-agadirsoussmassa.com/en/circuit-surf-trip-in-the-souss-massa/), linked below the map. No property coordinates, drive times or live conditions were invented.
- Final checks: `npm run check` reported zero errors/warnings/hints; `npm test` built production and passed all 34 tests. Playwright passed against development and the final production preview: selection, keyboard arrows, map links, pause/resume, reduced motion, no-JavaScript operation and all six map pages at 320, 390, 600, 768, 1024 and 1440 pixels. No browser errors occurred. A clipped French label at 320 pixels was shortened and rechecked.
- Ignored browser artifacts: `output/playwright/coast-map-checks.js`, `coast-map-desktop.png` and `coast-map-fr-mobile.png`. The temporary production preview was stopped after verification; keep the user's development server running.

## Earlier follow-up: villa photographs and room browsing

- Found 41 photographs in `Desktop/rooms villa`, grouped into `room1 dortoir`, `room2`, `romm3`, `room4` and `room5  with balcon`. Inspected all five sets and copied 24 selected pictures into `public/images/rooms/`. Desktop originals were not modified. The source-to-asset mapping is in [photo-sources.json](photo-sources.json).
- `room-1` through `room-5` now contain the actual room photos and bilingual descriptions of visible details. Names are descriptive labels: shared, cosy, sunlit, double/single and balcony rooms. Capacity, rates and private-bathroom arrangements were not inferred; numeric capacity and pricing remain `null`.
- `RoomShowcase.tsx` provides five accessible room tabs, keyboard navigation, room hash links and matching language-switch hashes. The active tab stays visible in the mobile scroll strip.
- `RoomGallery.tsx` provides animated image changes, hover zoom, thumbnails, previous/next controls, photo counts, touch swipes and keyboard/full-screen viewing with focus return. Reduced motion is respected. A no-JavaScript fallback exposes all rooms and 24 photo links; its CSS deliberately overrides Tailwind's hidden rule inside the base layer.
- `StayPreview.astro` adds five photo links on the homepage. The villa preview and marquee also use the supplied photographs. Stay copy, booking notes, footer captions, accommodation metadata and the SEO map reflect the actual room photos.
- Image generation added 111 responsive WebP files; subsequent runs reuse all 165 outputs from 33 sources. The site continues to use stock inspiration imagery outside the room content.
- Verification: production build succeeded; all 34 tests passed, including initial HTML containing every room and its cover photo and a booking submission using `room-5`. Browser QA passed against both development and the production server with enforced CSP: all five room sets, photo captions/details, tab/keyboard wrapping, arrows/thumbnails, lightbox/focus, emulated touch swipe, mobile EN/FR links/summary, reduced motion and no-JavaScript fallback. No browser errors were observed.
- Ignored review artifacts: `output/room-review/` contains contact sheets, the source index and import scripts. `output/playwright/villa-checks.js`, `villa-rooms-desktop.png`, `villa-rooms-fr-mobile.png` and `villa-preview-fr-mobile.png` record browser QA. The temporary production preview was stopped after checking; keep the user's development server running.

Remaining business information is listed in [content-needed.md](content-needed.md). Surf programmes and their inclusions remain provisional. No hosting, real prices, occupancy limits, live email or Turnstile setup was added.

## Earlier follow-up: real-content catalogue

- Room/programme details and room-gallery photo descriptions now live in `src/data/catalog.json`. Pages, booking choices, the stay summary and API allowlists share its stable IDs.
- Added optional verified capacities, room features, programme durations/inclusions and MAD amounts with mandatory bilingual price explanations. Approval flags control display of these additional facts. All five current entries remain demonstrations, with no actual prices or capacities entered.
- Galleries use English/French descriptions for each photograph and retain illustration warnings unless the actual photos have been supplied and approved.
- `npm run content:check` catches missing translations, duplicate IDs, invalid amounts, missing price explanations and missing image references. It runs before development, diagnostics and builds; build validation follows image generation. The schema is not included in client JavaScript.
- Read [editing-content.md](editing-content.md) for the exact editing workflow. Global introduction copy, facilities, activities and privacy notices still need separate review; per-entry approval does not approve the whole site.
- Verification: `npm run check` reported 0 errors/warnings/hints; `npm test` built the project and passed all 34 tests. New tests cover validation, approved/demonstration programme rendering, pricing and gallery descriptions.
- Reran the existing browser checks: all 12 mobile layouts, filters, quote preferences, keyboard gallery/focus, reduced motion, blocked storage and real preview booking/contact/newsletter submissions. Additional EN/FR checks verified individual photo descriptions, all programme filters and catalogue-to-booking links. No browser errors were observed.
- Ignored artifacts: `output/playwright/catalog-checks.js` and `catalog-room-fr-mobile.png`.
- No real owner assets were found in the project or in a connected Drive search. A question requesting official contact details and room facts was sent in chat; none had been provided when this update was saved. No live deployment or external account configuration was performed.

## Earlier follow-up: booking experience

- Added a live EN/FR stay summary: dates, nights, guests, room/programme preferences and quote currency, with no invented prices or availability.
- Shared date bounds now drive both validation and the date pickers: 1–60 nights, departure after arrival and a two-year horizon. Browser limits refresh on hydration and when returning to the tab, so static builds do not keep an old arrival minimum.
- Booking and contact forms show translated feedback beside rejected fields, associate errors with their inputs and focus the first field requiring attention. Service failures have separate messages and retain the entered details.
- Forms lock while sending. Unchanged retries reuse the request ID; edited details get a new ID. Guest details stay in memory and are never saved in browser storage.
- Verification: `npm run check` reported no errors, warnings or hints; the production build succeeded; all 29 automated tests passed; `git diff --check` passed.
- Browser checks covered real validation failures and corrected submissions, a saved enquiry with a deliberately lost response followed by a same-reference retry, a simulated service outage, EN/FR summaries, blocked session storage and mobile layouts. Expected network errors were produced by the deliberate failures; no unexpected page errors were observed.
- Local QA artifacts: `output/playwright/booking-checks.js`, `stay-summary-desktop.png` and `stay-summary-fr-mobile.png`. Artifacts and preview submissions remain ignored by Git.

See [verification.md](verification.md) for the distinction between this follow-up and the initial implementation checks. The next useful step is replacing the marked demonstration content with owner-approved facts, then configuring and verifying the live deployment.

## What we built

- Astro with the Node adapter, React islands, TypeScript, Tailwind CSS 4, self-hosted DM Sans and Instrument Serif, Lucide, Zod, sharp and optional Resend.
- An editorial coastal design: ivory, ocean blue, sage, clay and brown; a surfing hero, asymmetrical photos, large serif headings and responsive layouts.
- All 12 English/French public pages: Home, Accommodation, Surf, Activities, About and Book. See `src/data/routes.json` for the exact URLs.
- Shared header/footer, mobile navigation, page-preserving language switches and a contact/WhatsApp control driven by configuration.
- A CSS-animated experience gallery with pause, mobile scrolling and reduced-motion support; room lightboxes with keyboard controls and focus return; surf programme filters and quote-currency selection.
- Booking, contact, newsletter and health API endpoints. Booking accepts validated room/programme links and optional session-storage preferences. It records enquiries and never confirms reservations automatically.
- Strict validation, origin/content-type/method checks, bounded JSON payloads, honeypot, per-IP limits, process-local deduplication, escaped emails and optional Turnstile widgets with server verification.
- Private, synced JSONL storage before success; saved enquiries survive email failure. A persistent disk is required in production.
- Responsive hashed WebP generation, unique page metadata, canonical/hreflang tags, structured data, sitemap, robots and an EN/FR SEO map.
- Production Node server with security headers, caching, real 404 responses and legacy `?lang=en/fr` redirects.

## Run tomorrow

Dependencies are already installed. From the project folder:

```powershell
npm run dev
```

Use the Local URL Astro prints. The last successful launch used **http://127.0.0.1:3001/** because another program occupied port 3000. That page was checked and returned HTTP 200. The process may not remain running between sessions; restart it if needed. Do not stop an unrelated process just to reclaim port 3000.

For a production build preview:

```powershell
npm run build
npm run preview
```

The production preview uses **http://127.0.0.1:3100/** and saves test requests under ignored `output/preview-data/`.

## Initial implementation checks

- `npm run check`: 0 errors, warnings or hints.
- `npm test`: successful production build and **26 passing tests**, 0 failures.
- `npm audit --json`: **0 reported vulnerabilities**.
- Image generation reused all 54 generated WebP files from 9 source photographs.
- Production-browser checks passed for programme filtering/currency, keyboard lightbox, focus return, gallery pause/reduced motion, all 12 mobile layouts, blocked session storage, and actual booking/contact/newsletter form submissions. No browser page or console errors were observed.
- Browser testing found a fast first click could arrive before hydration. Room galleries and programme filters now use `client:idle`; the animated gallery and relevant forms warm up near the viewport. The updated build was rechecked.

These results are from the implementation session, not newly rerun for this documentation-only save. Details and verification limits are in [verification.md](verification.md). Local screenshots and browser QA code are in ignored `output/playwright/`.

## What still needs the owner

Business content is deliberately marked as provisional. Do not invent prices, facilities, testimonials, team biographies, exact location or service availability.

- Actual villa/room/team/activity photographs and permission to publish them.
- Verified room names, beds, capacity, amenities, prices, programme inclusions and booking terms. `room-1`, `room-2`, `first-wave`, `ocean-rhythm` and `nomad-soul-yoga` are demonstration entries.
- Official phone/WhatsApp, email, exact address, founder/team story and genuine testimonials.
- Approved privacy details, retention policy and newsletter/unsubscribe operations.
- Domain, hosting account, persistent volume and optional Resend/Turnstile credentials.

No live emails or real Turnstile challenges were verified without credentials. No hosting account was provisioned, site published, custom domain connected or DNS changed. Deployment is prepared, not completed. The development site remains noindex until configured with a real HTTPS domain.

Read [content-needed.md](content-needed.md), [deployment.md](deployment.md), [security-and-operations.md](security-and-operations.md), and [seo-map.md](seo-map.md). `render.yaml` is a prepared paid Node-service/persistent-disk blueprint; importing it would provision resources. Sites Worker hosting does not meet the requested persistent Node filesystem design.

## Git and working conventions

- Git is initialized on `main`, with separate commits for phases 1–10, the initial handoff and subsequent improvements. Use `git log` for the latest local commit.
- `.env`, runtime records, dependencies, build output and QA artifacts are ignored. No remote backup or push was performed in this session.
- Follow `prompt.md`: explain important decisions simply, retain the bilingual routes, use React only for interactive islands, avoid fabricated business claims, and commit completed changes.
- Rate limits and deduplication last 15 minutes in one Node process and reset on restart; use one instance for the current JSONL design.
- Rebuild after changing public environment variables. Never commit secrets or put private keys in `PUBLIC_` variables.
