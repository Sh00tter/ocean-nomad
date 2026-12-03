import type { Lang, Page } from '../lib/routes';
export const labels: Record<Lang, Record<Page, string>> = {
  en: { home: 'Home', accommodation: 'Stay', surf: 'Surf', activities: 'Explore', about: 'Our story', book: 'Plan your stay' },
  fr: { home: 'Accueil', accommodation: 'Séjourner', surf: 'Surfer', activities: 'Explorer', about: 'Notre histoire', book: 'Préparer mon séjour' },
};
export const metadata: Record<Lang, Record<Page, { title: string; description: string; h1: string }>> = {
  en: {
    home: { title: 'Ocean Nomad | Surf Camp & Villa in Imsouane, Morocco', description: 'Find your own rhythm in Imsouane with Ocean Nomad. Explore a surf camp and villa concept on Morocco’s Atlantic coast and enquire about your stay.', h1: 'Find your own rhythm.' },
    accommodation: { title: 'Surf Villa & Accommodation in Imsouane | Ocean Nomad', description: 'Step inside Ocean Nomad’s five villa rooms in Imsouane. Browse real photographs, explore the shared and balcony rooms, and enquire about your stay.', h1: 'A slower kind of stay.' },
    surf: { title: 'Surf Lessons & Surf Retreats in Imsouane | Ocean Nomad', description: 'Plan your surf experience in Imsouane, Morocco. Explore lesson and surf retreat concepts, yoga interests and the Bay, then request a tailored proposal.', h1: 'Let the ocean set the pace.' },
    activities: { title: 'Things to Do in Imsouane | Ocean Nomad Experiences', description: 'Explore ideas for your time in Imsouane: sandboarding, excursions, yoga, Moroccan food and Atlantic sunsets. Ask Ocean Nomad about current options.', h1: 'Beyond the breaking waves.' },
    about: { title: 'Our Story & Contact in Imsouane | Ocean Nomad', description: 'Meet the idea behind Ocean Nomad, a surf camp and villa in Imsouane, Morocco. Discover the destination, plan your journey and get in touch.', h1: 'A place. A feeling. A little freedom.' },
    book: { title: 'Enquire About Your Imsouane Stay | Ocean Nomad', description: 'Send Ocean Nomad your preferred dates, room and surf interests for an Imsouane stay. This booking enquiry is a request, not a confirmed reservation.', h1: 'Your next chapter starts here.' },
  },
  fr: {
    home: { title: 'Ocean Nomad | Surf Camp et Villa à Imsouane, Maroc', description: 'Trouvez votre rythme à Imsouane avec Ocean Nomad. Découvrez un projet de surf camp et de villa sur la côte atlantique du Maroc et préparez votre séjour.', h1: 'Trouvez votre propre rythme.' },
    accommodation: { title: 'Villa Surf et Hébergement à Imsouane | Ocean Nomad', description: 'Entrez dans les cinq chambres de la villa Ocean Nomad à Imsouane. Découvrez les photos, le dortoir et la chambre avec balcon, puis préparez votre séjour.', h1: 'Le goût de prendre son temps.' },
    surf: { title: 'Cours de Surf et Séjours à Imsouane | Ocean Nomad', description: 'Préparez votre expérience surf à Imsouane au Maroc. Explorez nos idées de cours, de séjours et de yoga, découvrez la Baie et demandez une proposition.', h1: 'Au rythme de l’océan.' },
    activities: { title: 'Que Faire à Imsouane ? | Expériences Ocean Nomad', description: 'Inspirez votre séjour à Imsouane : sandboard, excursions, yoga, cuisine marocaine et couchers de soleil. Renseignez-vous sur les activités disponibles.', h1: 'L’aventure continue à terre.' },
    about: { title: 'Notre Histoire et Contact à Imsouane | Ocean Nomad', description: 'Découvrez l’esprit Ocean Nomad, un projet de surf camp et de villa à Imsouane au Maroc. Explorez la destination, préparez votre trajet et contactez-nous.', h1: 'Un lieu. Une émotion. La liberté.' },
    book: { title: 'Demande de Séjour à Imsouane | Ocean Nomad', description: 'Envoyez vos dates, vos préférences de chambre et vos envies de surf à Ocean Nomad. Cette demande de séjour à Imsouane ne confirme pas une réservation.', h1: 'Votre prochaine histoire commence ici.' },
  },
};
