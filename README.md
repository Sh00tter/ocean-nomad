# Ocean Nomad

An editorial, bilingual surf camp and villa website for Imsouane, Morocco. Built with Astro, React islands, TypeScript, Tailwind CSS 4 and the Astro Node adapter. All 12 public pages are built as static HTML; only the API runs on demand.

Continuing a previous session? Read the [saved handoff](docs/handoff.md) for completed work, verification and next steps.

## Start locally

Node.js 22.23.4 or later is required; Node 24 LTS is recommended. From this folder:

```powershell
npm install
npm run dev
```

Open the Local URL Astro prints. The default is **http://localhost:3000**. If another program uses that port, Astro tries the next available port. Stop the server with Ctrl+C.

To configure the site, copy the example and edit the new file:

```powershell
Copy-Item .env.example .env
```

Do not put secrets in a `PUBLIC_` variable or commit `.env`. The site works without email or Turnstile keys: enquiries are saved locally under `data/`. The data folder is ignored by Git.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Live development on port 3000, or the next free port |
| `npm run check` | Astro and TypeScript diagnostics |
| `npm run content:check` | Validate the bilingual catalogue, price details and room-photo references |
| `npm run images` | Generate/reuse hashed responsive WebP images and thumbnails |
| `npm run build` | Optimize images, build static pages and compile the Node API |
| `npm start` | Serve the production build with security headers and redirects |
| `npm run preview` | Inspect the production build on `http://127.0.0.1:3100`; saved test requests use `output/preview-data/` |
| `npm test` | Build, then run routing, API, validation and failure-path tests |
| `npm audit` | Check installed dependencies against npm advisories |

For production preview, run `npm run build` before `npm run preview`. The preview still uses optional email/Turnstile settings from `.env` if you configured them. Use test addresses while reviewing.

## What is implemented

- Six English and six French pages, page-preserving language links, legacy `?lang=` redirects, real 404 responses.
- An editorial homepage, responsive local images, CSS-driven moving gallery, keyboard-accessible room lightboxes and programme filters.
- An animated coastal map on Home, Surf and About in both languages, with five selectable destinations, Google Maps links, keyboard controls and reduced-motion support. It works without JavaScript.
- Five villa rooms with 24 owner-supplied photographs, an animated room selector, swipeable galleries and a homepage room preview. Room descriptions cover visible details; rates and guest limits remain on enquiry.
- Owner-confirmed surf shops **Magic Bay** and **Reef Point**, with a wide choice of surfboards and surf equipment, featured on Home, Surf and About in both languages.
- Booking selections from validated query parameters; optional session storage contains only room/programme preferences, never guest information.
- Live bilingual stay summaries, date-picker limits matching server validation, accessible field feedback and safe retries after interrupted submissions.
- Booking, contact and newsletter JSON endpoints with validation, origin checks, bounded payloads, honeypot, rate limiting and process-local deduplication.
- Private, synced JSONL storage before success. Optional Resend notification and guest acknowledgement. **No automatic booking confirmation or payment collection.**
- Optional Cloudflare Turnstile with mounted widgets and matching server verification.
- Page-specific metadata, canonical/hreflang tags, sitemap, robots, social previews and minimal verified structured data.

The room photographs were supplied by the owner and show the villa. Surf/activity stock imagery and sample programmes remain marked. No prices, occupancy limits, unverified facilities, team biographies or reviews were invented. The site stays `noindex` until `PUBLIC_SITE_URL` is a real HTTPS domain.

## Where to edit

| File/folder | Contents |
| --- | --- |
| `src/styles/global.css` | Colours, self-hosted typography and responsive design |
| `src/data/site.ts` | Bilingual navigation and metadata |
| `src/data/catalog.json` | Room/programme catalogue, approval flags, prices and room-gallery descriptions |
| `src/data/catalog.ts` | Shared catalogue exports, ID validation and activity text |
| `src/components/sections/` | Homepage, inner-page content and React islands |
| `src/components/sections/CoastMap.astro` | Illustrated coastal map, bilingual spot descriptions and CSS animation |
| `src/assets/images/` | Source photographs |
| `public/images/rooms/` | Additional owner-supplied room photos; unique filenames required |
| `src/data/optimized-images.json` | Generated image manifest; do not edit by hand |
| `src/server/` | Validation, anti-spam, persistence and email |
| `scripts/start.mjs` | Production HTTP server, headers, static caching and redirects |
| `tests/` | Automated tests against an actual production server and isolated test storage |

Replace source images with owner-approved photographs and run `npm run images`. Use short descriptive filenames, such as `ocean-nomad-balcony-room-imsouane.jpg`, with verified locations only. Generated WebP filenames retain that name plus a content hash and width. Asset hashes depend on source bytes and settings, so unchanged outputs are reused. Build runs this automatically; no external photo downloads occur during a normal build. Update image descriptions when replacing photos.

Follow [the content editing guide](docs/editing-content.md) to add verified room details, programme inclusions and real prices. The same catalogue drives pages, booking selections and server validation. Development, diagnostics and builds check it automatically.

## Before launch

Read [the content checklist](docs/content-needed.md), [deployment instructions](docs/deployment.md), [storage and security notes](docs/security-and-operations.md) and [verification results](docs/verification.md). Start SEO work with [the strategy and 90-day plan](docs/seo-strategy.md) and [keyword research](docs/keyword-research.md); the page metadata map is available in [Markdown](docs/seo-map.md) and [CSV](docs/seo-map.csv). Regenerate the map after metadata changes with `npx tsx scripts/seo-map.ts`. Matching current/proposed fields are implemented; differing proposed headings remain recommendations.

A live deployment and custom domain are not configured. The included Render blueprint provides a starting point for a Node web service with a persistent disk. A static-only host cannot run these forms or preserve JSONL submissions.
