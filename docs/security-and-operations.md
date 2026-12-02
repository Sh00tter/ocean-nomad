# Security and storage operations

## Request handling

Submission endpoints accept POST JSON only. Requests require the configured exact Origin; the development server also permits its local origin. Cross-site fetch metadata is rejected. GET/HEAD are supported only by health and public pages. No permissive CORS headers or cookies are used.

Zod validates strict schemas, dates, 1–12 guests, 1–60 nights within two years, catalogue IDs, email, phone, text lengths, UUID idempotency keys and consent. These guest/stay bounds limit enquiries; they are not claims about room capacity or bookable inventory. Unknown object keys and control characters in single-line fields are rejected. JSON bodies are limited to 16 KiB, including streamed bodies without Content-Length. A hidden honeypot rejects obvious spam.

Per-IP limits within 15 minutes: 6 booking, 8 contact, 5 newsletter requests. Invalid requests that reach JSON parsing count toward the limit. Memory is capped. Identical validated content and repeated request IDs share the same result. A request ID reused with different content receives a conflict.

**Rate limiting and deduplication are held in one Node process for 15 minutes. They reset on restart and do not coordinate between instances.** Deploy one process/instance for this filesystem-based design. Deduplication does not constitute a persistent reservation system.

## Durable records

`DATA_DIRECTORY` receives `bookings.jsonl`, `contacts.jsonl` and `newsletter.jsonl`. Each line is a JSON record with a random reference, timestamp, consent version and validated fields. The server creates the private directory and uses restrictive creation permissions where the OS supports them. Records are appended through a per-file queue and synced before reporting success. Windows deployments should also apply an appropriate folder ACL.

The configured directory cannot be inside `public/` or `dist/`, including a resolved directory symlink. There is no public data-reading API. API responses and application error handling omit guest payloads, secrets, provider messages and filesystem paths. IP addresses are salted hashes in rate-limit memory and are not written into enquiry records. Turnstile tokens and honeypot values are not stored.

Use an absolute path on a persistent mounted disk in production. Back up the directory privately, monitor disk usage and health, restrict operator access, and set an owner-approved retention/deletion policy. Newsletter unsubscribe and data requests use the contact form’s privacy subject and require operator handling. There is no scheduled deletion or email retry worker.

## Email and anti-spam

Without `RESEND_API_KEY`, enquiries still save and the response reports email as disabled. With an API key, set `BOOKING_NOTIFICATION_EMAIL` and `BOOKING_FROM_EMAIL` to valid plain email addresses; verify the sender domain with Resend. Notification and guest acknowledgement are attempted independently with timeouts and provider idempotency keys. An email failure never deletes a saved enquiry. Acknowledgements explicitly state that bookings are unconfirmed.

Both `PUBLIC_TURNSTILE_SITE_KEY` and `CLOUDFLARE_TURNSTILE_SECRET_KEY` are required to enable Turnstile. A partial configuration fails closed. Hydrated form islands request public health/configuration, mount the actual widget, and submit its token. The server checks success, configured hostname and the specific form action. No Cloudflare script is downloaded when the feature is disabled. Siteverify calls time out and never expose credentials to the client. Reload pages after changing anti-spam configuration.

## Production server

Use `npm start`, not a generic static file server or the adapter entrypoint alone. The wrapper serves static pages and delegates only known API paths to Astro. It applies a hash-based CSP to inline framework/JSON-LD scripts and styles, with no unsafe-inline or unsafe-eval; anti-spam resources are restricted to Cloudflare’s challenge origin. It also sets nosniff, frame denial, referrer and permissions policies. HSTS is emitted when the configured production URL is HTTPS; local HTTP does not receive it. Hashed CSS/JS/WebP assets use immutable caching. HTML revalidates.

Forwarded IP headers are ignored by default. Set `TRUST_PROXY=true` only when the service is reachable exclusively through a trusted proxy that overwrites X-Forwarded-For. Otherwise attackers could bypass per-IP limits. The Astro allowed-domain list is derived from the configured hostname plus local development hosts.

## Verification boundaries

See [verification.md](verification.md) for commands actually run. Automated tests cover the implemented boundaries and selected failure paths; they are not proof against every attack. No live Resend delivery, real Turnstile challenge, deployed TLS, persistent-volume restart, custom domain or field Core Web Vitals has been validated without the corresponding service configuration.
