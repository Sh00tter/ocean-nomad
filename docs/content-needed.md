# Owner information needed before launch

The supplied name, surf camp/villa concept, Imsouane/Morocco location, actual room photographs and owner-confirmed surf shops have been treated as business facts. The following remain placeholders or unconfigured features.

Room/programme facts and room-gallery photo descriptions can be entered in `src/data/catalog.json`. Follow [the editing guide](editing-content.md); `npm run content:check` checks translations, IDs, prices and image references. Five room photo sets and visible room details are now supplied; programmes, rates, occupancy limits and operational details still need confirmation.

## Brand and photographs

- Final logo, business identity and preferred brand spelling.
- Received: 41 room photographs in five Desktop folders. Selected 24 for the website at the user's request; originals remain untouched. Shared spaces, exterior, surfing, team and confirmed activity photography are still needed.
- Founder story, team names, roles, biographies, portraits and approved commitments.
- Real testimonials with the guest’s permission and source/date. No guest reviews are currently displayed.

Stock sources, their license link and the selected room-photo provenance are recorded in [photo-sources.json](photo-sources.json). Room galleries use the supplied property images. Remaining stock images do not confirm services; replace them and remove their development notices when the corresponding content is approved.

## Accommodation

- Current room IDs are `room-1` through `room-5`, matching the supplied folder groups. Names such as “The shared room” and “The balcony room” are descriptive labels based on the photographs; provide official names if different.
- Room names, beds, occupancy, bathroom arrangements, accessibility details, check-in/out times and house rules.
- Verified facilities, Wi-Fi, terrace access, meals, dietary arrangements and distances; nothing is currently promised as included.
- Prices in the approved base currency, seasons, taxes, supplements, minimum stays, cancellation/deposit terms and availability process.

## Surf and activities

- Confirmed by the owner on 7 December 2026: Ocean Nomad has two surf shops, **Magic Bay** and **Reef Point**, with a wide selection of surfboards and surf equipment. This is now included on Home, Surf and About in English and French.
- Still needed for the shops: actual photographs, precise addresses/map locations, opening hours, contact details, specific board/equipment range and brands, prices, and sales/rental arrangements. No equipment is advertised as automatically included in a stay or programme.
- Confirm the programme names and IDs: `first-wave`, `ocean-rhythm`, `nomad-soul-yoga` are demonstration entries.
- Lesson levels, instructor qualifications, group sizes, schedule, safety arrangements, programme-specific equipment/inclusions, insurance and age limits.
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
