# Ocean Nomad SEO map

Research reviewed: 7 December 2026 (Africa/Casablanca). Current title, description and H1 values reflect the applied keyword pass in the repository, not a live Google listing. Matching current/proposed fields are implemented; different proposed headings remain recommendations. Owner approval is still needed for service details.

Read [the SEO strategy](seo-strategy.md) for priorities, content briefs, the launch checklist and measurement plan. Regenerate these Markdown/CSV reports with `npx tsx scripts/seo-map.ts` after metadata changes.

The [keyword research and implementation record](keyword-research.md) explains the Imsouane, Taghazout and Morocco clusters, their intent and the copy changes.

## Research and limits

English/French search samples and the first-party pages below suggest distinct camp, lesson/package and accommodation needs. This is a qualitative inference, not a search-volume study or a ranking audit. Home owns the main camp topic with Morocco surf holiday context; Surf owns lesson planning, longboard and the Imsouane-or-Taghazout comparison. Taghazout is a comparison destination, not Ocean Nomad’s address. Lesson planning copy does not promise approved instruction. No volume, difficulty or ranking forecasts are supplied.

Primary sources reviewed:

- [N’tona Surf Camp](https://ntonasurfcamp.com/): English camp, lessons and accommodation vocabulary.
- [Olas French site](https://olassurfmorocco.com/fr/): camp overview and separate stay/yoga offers.
- [The Little Kasbah programmes](https://www.thelittlekasbah.com/surf-camp-imsouane): concrete package and room information.
- [Surf Berbere](https://surfberbere.com/): Taghazout surf camp and Morocco surf holiday vocabulary.
- [Agadir Souss Massa regional surf guide](https://explore-agadirsoussmassa.com/en/circuit-surf-trip-in-the-souss-massa/): destination and spot context for the comparison.
- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions): reciprocal language alternates.
- [Google: title links](https://developers.google.com/search/docs/appearance/title-link): unique descriptive titles.
- [Google: noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing): robots blocking alone does not guarantee exclusion from search.

Competitor information informs search intent only. No competitor prices, amenities or testimonials were copied into Ocean Nomad content.

Owner-confirmed update, 7 December 2026: Magic Bay and Reef Point are Ocean Nomad’s two surf shops with a wide selection of surfboards and equipment. These names and facts now appear on Home, Surf and About in both languages. Shop addresses, hours, prices and rental/sales terms have not been supplied; programme approval remains separate.

## Implementation

Every public page has one H1, unique metadata, a canonical URL, EN/FR/x-default alternates, Open Graph/Twitter metadata and BreadcrumbList. LodgingBusiness includes only the supplied name and Imsouane/Morocco locality, with no invented rates, reviews, street address or coordinates. The sitemap contains 12 pages. Booking queries canonicalize to the base page. Unknown pages return HTTP 404.

With the current local configuration, HTML includes noindex and robots disallows crawling. Setting PUBLIC_SITE_URL to a non-placeholder HTTPS origin enables crawling/indexing directives at build time; this is not an owner-content approval gate. Follow the strategy before a public deployment. Search Console access, real-domain indexing and field performance have not been verified.

### EN /

- Intent: Commercial investigation
- Keywords: surf camp Imsouane; surf camp Morocco; Morocco surf holiday
- Priorities: Primary camp overview; clear Imsouane introduction; links to rooms and surf; approved differentiators and non-room photos
- Internal links: /surf; /accommodation; /activities; /about; /book
- Current title: Surf Camp & Villa in Imsouane, Morocco | Ocean Nomad
- Proposed title (retained): Surf Camp & Villa in Imsouane, Morocco | Ocean Nomad
- Current description: Surf and stay with Ocean Nomad in Imsouane. Five villa rooms and two surf shops, Magic Bay and Reef Point, with a wide range of surfboards and equipment.
- Proposed description (retained): Surf and stay with Ocean Nomad in Imsouane. Five villa rooms and two surf shops, Magic Bay and Reef Point, with a wide range of surfboards and equipment.
- Current H1: Surf & stay in Imsouane.
- Proposed H1 (implemented): Surf & stay in Imsouane.

### EN /accommodation

- Intent: Commercial investigation
- Keywords: accommodation Imsouane; surf villa Imsouane; rooms Imsouane
- Priorities: Keep five real room galleries; confirm names, occupancy, bathroom arrangements, amenities and price basis; useful room comparison
- Internal links: /book; /surf; /about
- Current title: Imsouane Accommodation & Surf Villa Rooms | Ocean Nomad
- Proposed title (retained): Imsouane Accommodation & Surf Villa Rooms | Ocean Nomad
- Current description: Looking for accommodation in Imsouane? Explore Ocean Nomad’s five villa rooms, from shared to balcony rooms, with real photos and pricing on enquiry.
- Proposed description (retained): Looking for accommodation in Imsouane? Explore Ocean Nomad’s five villa rooms, from shared to balcony rooms, with real photos and pricing on enquiry.
- Current H1: Your room in Imsouane.
- Proposed H1 (implemented): Your room in Imsouane.

### EN /surf

- Intent: Commercial investigation
- Keywords: Magic Bay surf shop; Reef Point surf shop; surfboards and equipment; surf lessons Imsouane; beginner surf lessons Imsouane; Imsouane longboard; Imsouane or Taghazout; surf trip Morocco
- Priorities: Owner-confirmed Magic Bay and Reef Point shops with boards/equipment implemented; lesson/longboard planning and destination comparison retained; confirm shop addresses, hours, photos, prices and rental/sales terms separately
- Internal links: /book; /activities; /accommodation
- Current title: Surf in Imsouane: Lessons & Surf Trip Ideas | Ocean Nomad
- Proposed title (retained): Surf in Imsouane: Lessons & Surf Trip Ideas | Ocean Nomad
- Current description: Meet Magic Bay and Reef Point, Ocean Nomad’s two surf shops. Explore a wide selection of surfboards and equipment, and plan your Imsouane surf stay.
- Proposed description (retained): Meet Magic Bay and Reef Point, Ocean Nomad’s two surf shops. Explore a wide selection of surfboards and equipment, and plan your Imsouane surf stay.
- Current H1: Surf in Imsouane, at your pace.
- Proposed H1 (implemented): Surf in Imsouane, at your pace.

### EN /activities

- Intent: Informational / navigational
- Keywords: things to do in Imsouane; Imsouane activities
- Priorities: Useful destination guidance; distinguish independent visitor ideas from confirmed services; verify operators, transport and availability
- Internal links: /surf; /book; /about
- Current title: Things to Do in Imsouane | Ocean Nomad Experiences
- Proposed title (retained): Things to Do in Imsouane | Ocean Nomad Experiences
- Current description: Explore things to do in Imsouane beyond surfing: Moroccan food, Atlantic sunsets, yoga and excursion ideas. Ask about options for your Morocco surf trip.
- Proposed description (retained): Explore things to do in Imsouane beyond surfing: Moroccan food, Atlantic sunsets, yoga and excursion ideas. Ask about options for your Morocco surf trip.
- Current H1: Things to do in Imsouane.
- Proposed H1 (implemented): Things to do in Imsouane.

### EN /about

- Intent: Informational / navigational
- Keywords: Ocean Nomad Imsouane; Ocean Nomad contact; how to get to Imsouane
- Priorities: Official contact details and exact property location; owner/team story; dated travel sources and approved privacy notice
- Internal links: /book; /surf; /accommodation
- Current title: Our Story & Contact in Imsouane | Ocean Nomad
- Proposed title (retained): Our Story & Contact in Imsouane | Ocean Nomad
- Current description: Meet Ocean Nomad, its villa and two surf shops, Magic Bay and Reef Point. Discover Imsouane and get in touch about rooms, surfboards and surf equipment.
- Proposed description (retained): Meet Ocean Nomad, its villa and two surf shops, Magic Bay and Reef Point. Discover Imsouane and get in touch about rooms, surfboards and surf equipment.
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
- Keywords: surf camp Imsouane; surf camp Maroc; séjour surf Maroc
- Priorities: Primary camp overview; clear Imsouane introduction; links to rooms and surf; approved differentiators and non-room photos
- Internal links: /fr/surf; /fr/hebergement; /fr/activites; /fr/a-propos; /fr/reservation
- Current title: Surf Camp et Villa à Imsouane, Maroc | Ocean Nomad
- Proposed title (retained): Surf Camp et Villa à Imsouane, Maroc | Ocean Nomad
- Current description: Surf et séjour à Imsouane avec Ocean Nomad. Cinq chambres de villa et deux surf shops, Magic Bay et Reef Point, pour les planches et le matériel de surf.
- Proposed description (retained): Surf et séjour à Imsouane avec Ocean Nomad. Cinq chambres de villa et deux surf shops, Magic Bay et Reef Point, pour les planches et le matériel de surf.
- Current H1: Surf et séjour à Imsouane.
- Proposed H1 (implemented): Surf et séjour à Imsouane.

### FR /fr/hebergement

- Intent: Commercial investigation
- Keywords: hébergement Imsouane; villa surf Imsouane; chambres Imsouane
- Priorities: Keep five real room galleries; confirm names, occupancy, bathroom arrangements, amenities and price basis; useful room comparison
- Internal links: /fr/reservation; /fr/surf; /fr/a-propos
- Current title: Chambres et Hébergement à Imsouane | Ocean Nomad
- Proposed title (retained): Chambres et Hébergement à Imsouane | Ocean Nomad
- Current description: Vous cherchez un hébergement à Imsouane ? Explorez les cinq chambres de la villa Ocean Nomad, du dortoir au balcon, avec photos réelles et tarifs sur demande.
- Proposed description (retained): Vous cherchez un hébergement à Imsouane ? Explorez les cinq chambres de la villa Ocean Nomad, du dortoir au balcon, avec photos réelles et tarifs sur demande.
- Current H1: Votre chambre à Imsouane.
- Proposed H1 (implemented): Votre chambre à Imsouane.

### FR /fr/surf

- Intent: Commercial investigation
- Keywords: surf shop Magic Bay; surf shop Reef Point; planches et matériel de surf; cours de surf Imsouane; cours de surf débutant Imsouane; longboard Imsouane; Taghazout ou Imsouane; surf trip Maroc
- Priorities: Owner-confirmed Magic Bay and Reef Point shops with boards/equipment implemented; lesson/longboard planning and destination comparison retained; confirm shop addresses, hours, photos, prices and rental/sales terms separately
- Internal links: /fr/reservation; /fr/activites; /fr/hebergement
- Current title: Surf à Imsouane : Cours et Idées de Séjour | Ocean Nomad
- Proposed title (retained): Surf à Imsouane : Cours et Idées de Séjour | Ocean Nomad
- Current description: Découvrez Magic Bay et Reef Point, les deux surf shops Ocean Nomad : un grand choix de planches et de matériel pour préparer votre séjour surf à Imsouane.
- Proposed description (retained): Découvrez Magic Bay et Reef Point, les deux surf shops Ocean Nomad : un grand choix de planches et de matériel pour préparer votre séjour surf à Imsouane.
- Current H1: Le surf à Imsouane, à votre rythme.
- Proposed H1 (implemented): Le surf à Imsouane, à votre rythme.

### FR /fr/activites

- Intent: Informational / navigational
- Keywords: que faire à Imsouane; activités Imsouane
- Priorities: Useful destination guidance; distinguish independent visitor ideas from confirmed services; verify operators, transport and availability
- Internal links: /fr/surf; /fr/reservation; /fr/a-propos
- Current title: Que Faire à Imsouane ? | Expériences Ocean Nomad
- Proposed title (retained): Que Faire à Imsouane ? | Expériences Ocean Nomad
- Current description: Que faire à Imsouane en dehors du surf ? Cuisine marocaine, couchers de soleil, yoga et idées d’excursions pour préparer votre séjour au Maroc.
- Proposed description (retained): Que faire à Imsouane en dehors du surf ? Cuisine marocaine, couchers de soleil, yoga et idées d’excursions pour préparer votre séjour au Maroc.
- Current H1: Que faire à Imsouane ?
- Proposed H1 (implemented): Que faire à Imsouane ?

### FR /fr/a-propos

- Intent: Informational / navigational
- Keywords: Ocean Nomad Imsouane; contact Ocean Nomad; comment aller à Imsouane
- Priorities: Official contact details and exact property location; owner/team story; dated travel sources and approved privacy notice
- Internal links: /fr/reservation; /fr/surf; /fr/hebergement
- Current title: Notre Histoire et Contact à Imsouane | Ocean Nomad
- Proposed title (retained): Notre Histoire et Contact à Imsouane | Ocean Nomad
- Current description: Découvrez Ocean Nomad, sa villa et ses deux surf shops, Magic Bay et Reef Point. Parlons de votre séjour à Imsouane, des planches et du matériel de surf.
- Proposed description (retained): Découvrez Ocean Nomad, sa villa et ses deux surf shops, Magic Bay et Reef Point. Parlons de votre séjour à Imsouane, des planches et du matériel de surf.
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
