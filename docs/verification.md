# Verification performed

Verified locally on 3 December 2026 (Africa/Casablanca). Dependency installation and the first design checks began on 2 December. Environment: Windows PowerShell, Node 24.13.0, npm 11.6.2.

## Automated checks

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
