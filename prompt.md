# OCEAN NOMAD — ASTRO + REACT DEVELOPMENT

## Role
Act as a World-Class Senior Astro/React Engineer, Award-Winning UI/UX Designer, Technical SEO Specialist, and Application Security Engineer.

Build **Ocean Nomad**, a premium surf camp and villa website in Imsouane, Morocco. It must feel like a boutique coastal hotel combined with an independent surf and travel magazine.

## 1. Technology
- **Astro** (static HTML at build time) with the **Node adapter** for server endpoints
- **React islands** (`@astrojs/react`) only for interactive parts, using **TypeScript**
- **Tailwind CSS v4**
- **Motion** only where truly needed (CSS animations first)
- **Lucide** icons (`lucide-react` in React islands, inline SVG in `.astro` files)
- **Astro API endpoints** (`src/pages/api/*.ts`) for the backend
- **Zod** for server-side validation
- **Resend** for transactional email (optional via env var)
- **Cloudflare Turnstile** for anti-spam (optional; enable only when the client widget is really mounted)
- **sharp** for image optimization
- Node.js 22.23.4+ (Node 24 LTS recommended), dev server on http://localhost:3000

Rules:
- Pages are `.astro` files with zero JavaScript by default.
- Use `client:visible` or `client:idle` for React islands, and `client:load` only when really necessary.

## 2. Design Direction
A distinctive editorial website with:
- Warm ivory `#F2EDE4`
- Dusty ocean blue `#A9C3C9`
- Sea sage `#A5BDB0`
- Sand clay `#CBA88E`
- Earth brown `#514034`

Use sophisticated typography, thin rounded outlines, capsule-shaped labels, asymmetrical photography, organic compositions and generous whitespace. Avoid generic AI-generated layouts and repetitive cards.

Fonts: **DM Sans or Manrope** for body text, **Instrument Serif** for editorial headlines, self-hosted via `@fontsource`.

Follow my supplied visual references if I attach them.

## 3. Website Sections (6 pages, English + French)

| Section | English URL | French URL |
| --- | --- | --- |
| Home | `/` | `/fr` |
| Accommodation | `/accommodation` | `/fr/hebergement` |
| Surf | `/surf` | `/fr/surf` |
| Activities | `/activities` | `/fr/activites` |
| About | `/about` | `/fr/a-propos` |
| Book | `/book` | `/fr/reservation` |

That makes 12 public pages in total.

**Home**
- Cinematic surfing hero (eager-loaded, high priority)
- Editorial Ocean Nomad introduction
- Short previews of Accommodation, Surf and Activities, each linking to its page
- Immersive moving photography gallery
- Guest testimonials (only real ones I provide)
- Imsouane destination information
- Short booking call-to-action
- Distinctive editorial footer

**Accommodation**
- The villa and rooms, with an interactive room gallery (React island): thumbnails, lightbox, keyboard support
- Facilities and what's included, with only verified information
- Each room has an ID (e.g. `room-1`) and a "Book this room" link to `/book?room=room-1`

**Surf**
- Surf lessons, levels, equipment, schedule, the Imsouane wave and spots
- Surf packages and programs with a filter and a currency selector (React island)
- Each package has an ID (e.g. `nomad-soul-yoga`) and a "Book this package" link to `/book?package=nomad-soul-yoga`
- Wellness and yoga add-ons live here as package options

**Activities**
- Sandboarding, quad adventures, excursions, yoga, fishing, food experiences, sunsets and so on
- Each activity has an anchor (e.g. `/activities#sandboarding`)

**About**
- Story, team, the Ocean Nomad philosophy, life at Ocean Nomad
- Location and how to get to Imsouane
- Contact details, WhatsApp, and the contact form (React island)

**Book**
- Booking inquiry form (React island): dates, guests, package or room, guest details
- Reads `?package=` and `?room=`, validates the IDs, and restores the last selection from sessionStorage when available (storage must be optional)
- Clear message that this is an inquiry and **not** an automatic confirmation
- Newsletter signup in the footer on every page

Also on every page: a header, a language switcher that keeps the current page and booking query parameters, and a floating WhatsApp button (all WhatsApp links use the same configured number).

Unknown pages return HTTP 404. `?lang=fr` and `?lang=en` redirect to the language-specific URLs.

## 4. Moving Photography Gallery
Create a reusable component: `src/components/sections/ExperienceMarquee.tsx` (React island, `client:visible`).

It showcases surfing, villa life, yoga, sandboarding, quad adventures, excursions, food, sunsets and other verified experiences.

Requirements:
- Smooth infinite horizontal movement on desktop, using a CSS transform animation (no JS animation loop)
- Mixed portrait and landscape images
- Subtle image zoom on hover
- Activity titles revealed on hover or focus
- Pause on hover or keyboard focus
- Each image links to the matching section (e.g. Surf, `/activities#sandboarding`, Accommodation)
- Touch-friendly horizontal scrolling on mobile (scroll-snap)
- Accessible pause/play button
- Respect `prefers-reduced-motion`
- Responsive WebP images with `srcset`, `sizes`, width and height set to avoid layout shift
- Visually distinctive and performant

## 5. SEO — Critical Priority
- Unique title and meta description per page, in the initial HTML
- Canonical URLs and English/French `hreflang` alternates
- Open Graph and Twitter metadata
- `/sitemap.xml` listing all 12 pages, and `/robots.txt` linking to it
- `LodgingBusiness` JSON-LD with **verified** business information only
- Semantic HTML, breadcrumbs (with `BreadcrumbList` schema) and strong internal linking
- Optimized WebP images and strong Core Web Vitals

Target search terms, mapped to pages:
- Surf camp Imsouane, Surf lessons Imsouane, Surf retreat Morocco → **Surf** and **Home**
- Surf villa Imsouane, Surf accommodation Imsouane → **Accommodation**
- Things to do in Imsouane → **Activities**

Research keywords before finalizing the strategy. Produce `docs/seo-map.md` and `docs/seo-map.csv` with search intent, keywords, content priorities, internal links, and current vs proposed title, description and H1 for each of the 12 pages.

## 6. Secure Booking Backend
Create `src/pages/api/booking.ts` (plus `contact.ts`, `newsletter.ts`, `health.ts`).

Booking requirements:
- Validate all inputs with Zod
- Verify Cloudflare Turnstile server-side (when enabled)
- Per-IP rate limiting
- Restrict allowed methods, content type and payload size
- Validate arrival and departure dates, guest counts, and package and room IDs
- Honeypot field and duplicate-submission prevention
- Safe, escaped email templates
- Resend API key only in server-side environment variables
- No sensitive information in errors or logs
- Send the inquiry to Ocean Nomad and an acknowledgment to the guest
- **Never automatically confirm a reservation**
- No database. Save every submission to `bookings.jsonl`, `contacts.jsonl` or `newsletter.jsonl` in `DATA_DIRECTORY` **before** reporting success. If the email fails, keep the saved inquiry.
- Note the limitation: rate limiting and deduplication live in one Node process.

## 7. Security
Follow OWASP secure coding practices. Prevent XSS, injection, CSRF (origin and content-type checks on POST endpoints), insecure redirects, API abuse, secret exposure, unauthorized access, email header injection and vulnerable dependencies.

Use context-appropriate output encoding, strict validation, security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), least-privilege access and `npm audit`. Do not assume sanitization alone is sufficient.

## 8. Performance
- Fast mobile loading with minimal client JavaScript
- `npm run images` generates responsive WebP files and thumbnails into `public/images/optimized/` plus a manifest at `src/data/optimized-images.json`. Filenames include a hash of the source and settings, and unchanged images are reused. Builds run it automatically.
- Hero loads eagerly; galleries, thumbnails and decorative images load lazily
- Self-hosted fonts, CDN-friendly caching headers
- Lightweight animations only, no heavy third-party scripts

## 9. Project Structure
```
astro.config.mjs
src/pages/ (+ src/pages/fr/)   the 6 pages and API endpoints
src/layouts/SiteLayout.astro   document, metadata, header, footer
src/components/layout/         header, footer, language switcher
src/components/sections/       Astro sections and React islands
src/lib/                       URL helpers, page metadata
src/server/                    validation, persistence, booking handling
src/data/                      bilingual content, packages, rooms
src/assets/images/             imported photographs
public/images/rooms/           room photographs
scripts/start.mjs              production server with legacy redirects
tests/                         routing and API tests
docs/seo-map.md, docs/seo-map.csv
```

Scripts: `dev`, `check`, `images`, `build`, `start`, `preview`, `test`.

Environment variables:
- Public: `PUBLIC_SITE_URL`, `PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_CONTACT_EMAIL`, `PUBLIC_DIRECT_BOOKING_URL`
- Server: `DATA_DIRECTORY`, `RESEND_API_KEY`, `BOOKING_NOTIFICATION_EMAIL`, `BOOKING_FROM_EMAIL`, `CLOUDFLARE_TURNSTILE_SECRET_KEY`, `HOST`, `PORT`

Provide a `.env.example`.

## 10. Development Workflow
Work in phases and finish each one before starting the next:
1. Initialize Astro with React, TypeScript, Tailwind CSS and the Node adapter
2. Design system (colors, fonts, spacing, capsule labels)
3. Layout components (SiteLayout, header, footer, language switcher)
4. Homepage
5. Moving experience gallery
6. Accommodation, Surf, Activities, About and Book pages
7. SEO and localization (EN/FR)
8. Secure API endpoints
9. Tests and security checks
10. Deployment and custom domain

**Deployment:** Astro with the Node adapter needs a Node host (Railway, Render, a VPS, or Vercel/Netlify with the matching adapter). Static-only hosting cannot run the form endpoints. Recommend the simplest option for a beginner and explain the steps.

## Rules
- Explain important decisions and commands clearly, because I am a beginner.
- **Do not fabricate** business information, prices, reviews or facilities. Use clearly marked placeholders and list everything I must supply (photos, prices, phone, email, testimonials).
- **Do not claim** that functionality or security tests pass unless you have actually run them.
- Initialize a Git repository and commit after each phase.

## Final Objective
Deliver a fully functional, secure, SEO-optimized, bilingual (EN/FR) Ocean Nomad website with six sections (Home, Accommodation, Surf, Activities, About, Book) and a distinctive editorial design. It must feel like a professionally art-directed surf and travel experience, not a generic AI-generated website.

**Begin by** creating the Astro project, installing dependencies, configuring Tailwind CSS, and implementing the design system and homepage.