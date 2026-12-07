import type { Lang, Page } from '../lib/routes';
export const labels: Record<Lang, Record<Page, string>> = {
  en: { home: 'Home', accommodation: 'Stay', surf: 'Surf', activities: 'Explore', about: 'Our story', book: 'Plan your stay' },
  fr: { home: 'Accueil', accommodation: 'Séjourner', surf: 'Surfer', activities: 'Explorer', about: 'Notre histoire', book: 'Préparer mon séjour' },
};
export const metadata: Record<Lang, Record<Page, { title: string; description: string; h1: string }>> = {
  en: {
    home: { title: 'Surf Camp & Villa in Imsouane, Morocco | Ocean Nomad', description: 'Plan your Morocco surf holiday in Imsouane with Ocean Nomad. Explore five villa rooms, compare surf stay ideas and enquire about dates and availability.', h1: 'Surf & stay in Imsouane.' },
    accommodation: { title: 'Imsouane Accommodation & Surf Villa Rooms | Ocean Nomad', description: 'Looking for accommodation in Imsouane? Explore Ocean Nomad’s five villa rooms, from shared to balcony rooms, with real photos and pricing on enquiry.', h1: 'Your room in Imsouane.' },
    surf: { title: 'Surf in Imsouane: Lessons & Surf Trip Ideas | Ocean Nomad', description: 'Planning surf lessons or a longboard trip in Imsouane? Explore the Bay, compare Imsouane and Taghazout, and ask about Ocean Nomad’s proposed surf stays.', h1: 'Surf in Imsouane, at your pace.' },
    activities: { title: 'Things to Do in Imsouane | Ocean Nomad Experiences', description: 'Explore things to do in Imsouane beyond surfing: Moroccan food, Atlantic sunsets, yoga and excursion ideas. Ask about options for your Morocco surf trip.', h1: 'Things to do in Imsouane.' },
    about: { title: 'Our Story & Contact in Imsouane | Ocean Nomad', description: 'Meet the idea behind Ocean Nomad, a surf camp and villa in Imsouane, Morocco. Discover the destination, plan your journey and get in touch.', h1: 'A place. A feeling. A little freedom.' },
    book: { title: 'Enquire About Your Imsouane Stay | Ocean Nomad', description: 'Send Ocean Nomad your preferred dates, room and surf interests for an Imsouane stay. This booking enquiry is a request, not a confirmed reservation.', h1: 'Your next chapter starts here.' },
  },
  fr: {
    home: { title: 'Surf Camp et Villa à Imsouane, Maroc | Ocean Nomad', description: 'Préparez votre séjour surf au Maroc à Imsouane avec Ocean Nomad. Découvrez cinq chambres de villa et nos idées de séjour, puis demandez les disponibilités.', h1: 'Surf et séjour à Imsouane.' },
    accommodation: { title: 'Chambres et Hébergement à Imsouane | Ocean Nomad', description: 'Vous cherchez un hébergement à Imsouane ? Explorez les cinq chambres de la villa Ocean Nomad, du dortoir au balcon, avec photos réelles et tarifs sur demande.', h1: 'Votre chambre à Imsouane.' },
    surf: { title: 'Surf à Imsouane : Cours et Idées de Séjour | Ocean Nomad', description: 'Envie de cours de surf ou de longboard à Imsouane ? Découvrez la Baie, comparez Imsouane et Taghazout et renseignez-vous sur nos projets de séjour surf.', h1: 'Le surf à Imsouane, à votre rythme.' },
    activities: { title: 'Que Faire à Imsouane ? | Expériences Ocean Nomad', description: 'Que faire à Imsouane en dehors du surf ? Cuisine marocaine, couchers de soleil, yoga et idées d’excursions pour préparer votre séjour au Maroc.', h1: 'Que faire à Imsouane ?' },
    about: { title: 'Notre Histoire et Contact à Imsouane | Ocean Nomad', description: 'Découvrez l’esprit Ocean Nomad, un projet de surf camp et de villa à Imsouane au Maroc. Explorez la destination, préparez votre trajet et contactez-nous.', h1: 'Un lieu. Une émotion. La liberté.' },
    book: { title: 'Demande de Séjour à Imsouane | Ocean Nomad', description: 'Envoyez vos dates, vos préférences de chambre et vos envies de surf à Ocean Nomad. Cette demande de séjour à Imsouane ne confirme pas une réservation.', h1: 'Votre prochaine histoire commence ici.' },
  },
};
