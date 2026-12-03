# Owner information needed before launch

Only the supplied name, surf camp/villa concept and Imsouane/Morocco location have been treated as business facts. The following remain placeholders or unconfigured features.

Room/programme facts and room-gallery photo descriptions can now be entered in `src/data/catalog.json`. Follow [the editing guide](editing-content.md); `npm run content:check` checks translations, IDs, prices and image references. All current entries still await owner approval.

## Brand and photographs

- Final logo, business identity and preferred brand spelling.
- Owner-approved photographs of the actual villa, every room, shared spaces, surfing, team and confirmed activities; rights to publish them and useful descriptions.
- Founder story, team names, roles, biographies, portraits and approved commitments.
- Real testimonials with the guest’s permission and source/date. No guest reviews are currently displayed.

The stock sources and license link are recorded in [photo-sources.json](photo-sources.json). Stock images do not depict the property or confirm services. Replace them and remove development notices only once the corresponding content is approved.

## Accommodation

- Replace `room-1` and `room-2` concepts with a verified room catalogue, retaining stable IDs or updating the server allowlist and links together.
- Room names, beds, occupancy, bathroom arrangements, accessibility details, check-in/out times and house rules.
- Verified facilities, Wi-Fi, terrace access, meals, dietary arrangements and distances; nothing is currently promised as included.
- Prices in the approved base currency, seasons, taxes, supplements, minimum stays, cancellation/deposit terms and availability process.

## Surf and activities

- Confirm the programme names and IDs: `first-wave`, `ocean-rhythm`, `nomad-soul-yoga` are demonstration entries.
- Lesson levels, instructor qualifications, group sizes, schedule, safety arrangements, equipment, insurance, age limits and inclusions.
- Actual programme durations and prices. The currency selector currently records a quote preference; no conversion rates or prices are fabricated.
- Which yoga, sandboarding, quad, excursion, food and fishing experiences are actually offered; licensed operators, access, transport, safety rules, costs and seasonal availability.

## Contact and operations

- Official WhatsApp number with country code, contact email, exact address and meeting/map location.
- Verified domain for `PUBLIC_SITE_URL` and optional HTTPS booking-provider URL.
- Notification inbox, verified sender address/domain and a Resend API key if email is wanted.
- Turnstile site/secret keys, with the production hostname registered, if anti-spam is wanted.
- Hosting account with a persistent disk, backup ownership, monitoring and a process for reviewing saved requests if email is disabled or fails.
- Owner-approved privacy notice: data controller identity, contact, retention period, request handling, hosting location and processors. Review the draft at `/about#privacy` and `/fr/a-propos#privacy`.
- Newsletter content, frequency, opt-in/retention policy and a process for handling unsubscribe requests. No campaigns or automated marketing sends are configured.

Use `.env.example` as the configuration reference. Never paste secret keys into the website content or commit them to Git.
