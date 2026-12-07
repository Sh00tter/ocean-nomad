# Ocean Nomad SEO map

Research reviewed: 7 December 2026 (Africa/Casablanca). Current title, description and H1 values come from the existing repository metadata, not a live Google listing. Proposed headings are recommendations and have not been applied. Titles and descriptions are retained pending owner-approved service details.

Read [the SEO strategy](seo-strategy.md) for priorities, content briefs, the launch checklist and measurement plan. Regenerate these Markdown/CSV reports with `npx tsx scripts/seo-map.ts` after metadata changes.

## Research and limits

English/French search samples and the first-party pages below suggest distinct camp, lesson/package and accommodation needs. This is a qualitative inference, not a search-volume study or a ranking audit. Home owns the main camp topic; Surf owns lessons and programmes. Broader Morocco retreat terms are a later opportunity after the offer is confirmed. Lesson, beginner and package targets are conditional on services actually offered. No volume, difficulty or ranking forecasts are supplied.

Primary sources reviewed:

- [N’tona Surf Camp](https://ntonasurfcamp.com/): English camp, lessons and accommodation vocabulary.
- [Olas French site](https://olassurfmorocco.com/fr/): camp overview and separate stay/yoga offers.
- [The Little Kasbah programmes](https://www.thelittlekasbah.com/surf-camp-imsouane): concrete package and room information.
- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions): reciprocal language alternates.
- [Google: title links](https://developers.google.com/search/docs/appearance/title-link): unique descriptive titles.
- [Google: noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing): robots blocking alone does not guarantee exclusion from search.

Competitor information informs search intent only. No competitor prices, amenities or testimonials were copied into Ocean Nomad content.

## Implementation

Every public page has one H1, unique metadata, a canonical URL, EN/FR/x-default alternates, Open Graph/Twitter metadata and BreadcrumbList. LodgingBusiness includes only the supplied name and Imsouane/Morocco locality, with no invented rates, reviews, street address or coordinates. The sitemap contains 12 pages. Booking queries canonicalize to the base page. Unknown pages return HTTP 404.

With the current local configuration, HTML includes noindex and robots disallows crawling. Setting PUBLIC_SITE_URL to a non-placeholder HTTPS origin enables crawling/indexing directives at build time; this is not an owner-content approval gate. Follow the strategy before a public deployment. Search Console access, real-domain indexing and field performance have not been verified.

### EN /

- Intent: Commercial investigation
- Keywords: surf camp Imsouane; surf stay Imsouane
- Priorities: Primary camp overview; clear Imsouane introduction; links to rooms and surf; approved differentiators and non-room photos
- Internal links: /surf; /accommodation; /activities; /about; /book
- Current title: Ocean Nomad | Surf Camp & Villa in Imsouane, Morocco
- Proposed title (retained): Ocean Nomad | Surf Camp & Villa in Imsouane, Morocco
- Current description: Find your own rhythm in Imsouane with Ocean Nomad. Explore a surf camp and villa concept on Morocco’s Atlantic coast and enquire about your stay.
- Proposed description (retained): Find your own rhythm in Imsouane with Ocean Nomad. Explore a surf camp and villa concept on Morocco’s Atlantic coast and enquire about your stay.
- Current H1: Find your own rhythm.
- Proposed H1 (not applied): Your surf stay in Imsouane.

### EN /accommodation

- Intent: Commercial investigation
- Keywords: accommodation Imsouane; surf villa Imsouane; rooms Imsouane
- Priorities: Keep five real room galleries; confirm names, occupancy, bathroom arrangements, amenities and price basis; useful room comparison
- Internal links: /book; /surf; /about
- Current title: Surf Villa & Accommodation in Imsouane | Ocean Nomad
- Proposed title (retained): Surf Villa & Accommodation in Imsouane | Ocean Nomad
- Current description: Step inside Ocean Nomad’s five villa rooms in Imsouane. Browse real photographs, explore the shared and balcony rooms, and enquire about your stay.
- Proposed description (retained): Step inside Ocean Nomad’s five villa rooms in Imsouane. Browse real photographs, explore the shared and balcony rooms, and enquire about your stay.
- Current H1: A slower kind of stay.
- Proposed H1 (not applied): Five villa rooms in Imsouane.

### EN /surf

- Intent: Commercial investigation
- Keywords: surf lessons Imsouane; beginner surf lessons Imsouane; Imsouane surf packages
- Priorities: Target lesson/package queries only for approved services; verify levels, qualifications, equipment, duration, group sizes, inclusions and prices
- Internal links: /book; /activities; /accommodation
- Current title: Surf Lessons & Surf Retreats in Imsouane | Ocean Nomad
- Proposed title (retained): Surf Lessons & Surf Retreats in Imsouane | Ocean Nomad
- Current description: Plan your surf experience in Imsouane, Morocco. Explore lesson and surf retreat concepts, yoga interests and the Bay, then request a tailored proposal.
- Proposed description (retained): Plan your surf experience in Imsouane, Morocco. Explore lesson and surf retreat concepts, yoga interests and the Bay, then request a tailored proposal.
- Current H1: Let the ocean set the pace.
- Proposed H1 (not applied): Explore surfing in Imsouane.

### EN /activities

- Intent: Informational / navigational
- Keywords: things to do in Imsouane; Imsouane activities
- Priorities: Useful destination guidance; distinguish independent visitor ideas from confirmed services; verify operators, transport and availability
- Internal links: /surf; /book; /about
- Current title: Things to Do in Imsouane | Ocean Nomad Experiences
- Proposed title (retained): Things to Do in Imsouane | Ocean Nomad Experiences
- Current description: Explore ideas for your time in Imsouane: sandboarding, excursions, yoga, Moroccan food and Atlantic sunsets. Ask Ocean Nomad about current options.
- Proposed description (retained): Explore ideas for your time in Imsouane: sandboarding, excursions, yoga, Moroccan food and Atlantic sunsets. Ask Ocean Nomad about current options.
- Current H1: Beyond the breaking waves.
- Proposed H1 (not applied): Things to do in Imsouane.

### EN /about

- Intent: Informational / navigational
- Keywords: Ocean Nomad Imsouane; Ocean Nomad contact; how to get to Imsouane
- Priorities: Official contact details and exact property location; owner/team story; dated travel sources and approved privacy notice
- Internal links: /book; /surf; /accommodation
- Current title: Our Story & Contact in Imsouane | Ocean Nomad
- Proposed title (retained): Our Story & Contact in Imsouane | Ocean Nomad
- Current description: Meet the idea behind Ocean Nomad, a surf camp and villa in Imsouane, Morocco. Discover the destination, plan your journey and get in touch.
- Proposed description (retained): Meet the idea behind Ocean Nomad, a surf camp and villa in Imsouane, Morocco. Discover the destination, plan your journey and get in touch.
- Current H1: A place. A feeling. A little freedom.
- Proposed H1 (not applied): Ocean Nomad, Imsouane.

### EN /book

- Intent: Transactional enquiry
- Keywords: Ocean Nomad booking; Imsouane surf stay enquiry
- Priorities: Clear enquiry process; dates and selected room/programme; approved terms and privacy; no confirmation claim
- Internal links: /surf; /accommodation; /about
- Current title: Enquire About Your Imsouane Stay | Ocean Nomad
- Proposed title (retained): Enquire About Your Imsouane Stay | Ocean Nomad
- Current description: Send Ocean Nomad your preferred dates, room and surf interests for an Imsouane stay. This booking enquiry is a request, not a confirmed reservation.
- Proposed description (retained): Send Ocean Nomad your preferred dates, room and surf interests for an Imsouane stay. This booking enquiry is a request, not a confirmed reservation.
- Current H1: Your next chapter starts here.
- Proposed H1 (not applied): Plan your Imsouane stay.

### FR /fr

- Intent: Commercial investigation
- Keywords: surf camp Imsouane; séjour surf Imsouane
- Priorities: Primary camp overview; clear Imsouane introduction; links to rooms and surf; approved differentiators and non-room photos
- Internal links: /fr/surf; /fr/hebergement; /fr/activites; /fr/a-propos; /fr/reservation
- Current title: Ocean Nomad | Surf Camp et Villa à Imsouane, Maroc
- Proposed title (retained): Ocean Nomad | Surf Camp et Villa à Imsouane, Maroc
- Current description: Trouvez votre rythme à Imsouane avec Ocean Nomad. Découvrez un projet de surf camp et de villa sur la côte atlantique du Maroc et préparez votre séjour.
- Proposed description (retained): Trouvez votre rythme à Imsouane avec Ocean Nomad. Découvrez un projet de surf camp et de villa sur la côte atlantique du Maroc et préparez votre séjour.
- Current H1: Trouvez votre propre rythme.
- Proposed H1 (not applied): Votre séjour surf à Imsouane.

### FR /fr/hebergement

- Intent: Commercial investigation
- Keywords: hébergement Imsouane; villa surf Imsouane; chambres Imsouane
- Priorities: Keep five real room galleries; confirm names, occupancy, bathroom arrangements, amenities and price basis; useful room comparison
- Internal links: /fr/reservation; /fr/surf; /fr/a-propos
- Current title: Villa Surf et Hébergement à Imsouane | Ocean Nomad
- Proposed title (retained): Villa Surf et Hébergement à Imsouane | Ocean Nomad
- Current description: Entrez dans les cinq chambres de la villa Ocean Nomad à Imsouane. Découvrez les photos, le dortoir et la chambre avec balcon, puis préparez votre séjour.
- Proposed description (retained): Entrez dans les cinq chambres de la villa Ocean Nomad à Imsouane. Découvrez les photos, le dortoir et la chambre avec balcon, puis préparez votre séjour.
- Current H1: Le goût de prendre son temps.
- Proposed H1 (not applied): Cinq chambres de villa à Imsouane.

### FR /fr/surf

- Intent: Commercial investigation
- Keywords: cours de surf Imsouane; cours de surf débutant Imsouane; stage surf Imsouane
- Priorities: Target lesson/package queries only for approved services; verify levels, qualifications, equipment, duration, group sizes, inclusions and prices
- Internal links: /fr/reservation; /fr/activites; /fr/hebergement
- Current title: Cours de Surf et Séjours à Imsouane | Ocean Nomad
- Proposed title (retained): Cours de Surf et Séjours à Imsouane | Ocean Nomad
- Current description: Préparez votre expérience surf à Imsouane au Maroc. Explorez nos idées de cours, de séjours et de yoga, découvrez la Baie et demandez une proposition.
- Proposed description (retained): Préparez votre expérience surf à Imsouane au Maroc. Explorez nos idées de cours, de séjours et de yoga, découvrez la Baie et demandez une proposition.
- Current H1: Au rythme de l’océan.
- Proposed H1 (not applied): Découvrez le surf à Imsouane.

### FR /fr/activites

- Intent: Informational / navigational
- Keywords: que faire à Imsouane; activités Imsouane
- Priorities: Useful destination guidance; distinguish independent visitor ideas from confirmed services; verify operators, transport and availability
- Internal links: /fr/surf; /fr/reservation; /fr/a-propos
- Current title: Que Faire à Imsouane ? | Expériences Ocean Nomad
- Proposed title (retained): Que Faire à Imsouane ? | Expériences Ocean Nomad
- Current description: Inspirez votre séjour à Imsouane : sandboard, excursions, yoga, cuisine marocaine et couchers de soleil. Renseignez-vous sur les activités disponibles.
- Proposed description (retained): Inspirez votre séjour à Imsouane : sandboard, excursions, yoga, cuisine marocaine et couchers de soleil. Renseignez-vous sur les activités disponibles.
- Current H1: L’aventure continue à terre.
- Proposed H1 (not applied): Que faire à Imsouane ?

### FR /fr/a-propos

- Intent: Informational / navigational
- Keywords: Ocean Nomad Imsouane; contact Ocean Nomad; comment aller à Imsouane
- Priorities: Official contact details and exact property location; owner/team story; dated travel sources and approved privacy notice
- Internal links: /fr/reservation; /fr/surf; /fr/hebergement
- Current title: Notre Histoire et Contact à Imsouane | Ocean Nomad
- Proposed title (retained): Notre Histoire et Contact à Imsouane | Ocean Nomad
- Current description: Découvrez l’esprit Ocean Nomad, un projet de surf camp et de villa à Imsouane au Maroc. Explorez la destination, préparez votre trajet et contactez-nous.
- Proposed description (retained): Découvrez l’esprit Ocean Nomad, un projet de surf camp et de villa à Imsouane au Maroc. Explorez la destination, préparez votre trajet et contactez-nous.
- Current H1: Un lieu. Une émotion. La liberté.
- Proposed H1 (not applied): Ocean Nomad, Imsouane.

### FR /fr/reservation

- Intent: Transactional enquiry
- Keywords: réservation Ocean Nomad; demande séjour surf Imsouane
- Priorities: Clear enquiry process; dates and selected room/programme; approved terms and privacy; no confirmation claim
- Internal links: /fr/surf; /fr/hebergement; /fr/a-propos
- Current title: Demande de Séjour à Imsouane | Ocean Nomad
- Proposed title (retained): Demande de Séjour à Imsouane | Ocean Nomad
- Current description: Envoyez vos dates, vos préférences de chambre et vos envies de surf à Ocean Nomad. Cette demande de séjour à Imsouane ne confirme pas une réservation.
- Proposed description (retained): Envoyez vos dates, vos préférences de chambre et vos envies de surf à Ocean Nomad. Cette demande de séjour à Imsouane ne confirme pas une réservation.
- Current H1: Votre prochaine histoire commence ici.
- Proposed H1 (not applied): Préparez votre séjour à Imsouane.
