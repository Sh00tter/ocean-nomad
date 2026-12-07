import type { Lang, Page } from '../lib/routes';
export const labels: Record<Lang, Record<Page, string>> = {
  en: { home: 'Home', accommodation: 'Stay', surf: 'Surf', activities: 'Explore', about: 'Our story', book: 'Plan your stay' },
  fr: { home: 'Accueil', accommodation: 'Séjourner', surf: 'Surfer', activities: 'Explorer', about: 'Notre histoire', book: 'Préparer mon séjour' },
};
export const metadata: Record<Lang, Record<Page, { title: string; description: string; h1: string }>> = {
  en: {
    home: { title: 'Surf Camp & Villa in Imsouane, Morocco | Ocean Nomad', description: 'Surf and stay with Ocean Nomad in Imsouane. Five villa rooms and two surf shops, Magic Bay and Reef Point, with a wide range of surfboards and equipment.', h1: 'Surf & stay in Imsouane.' },
    accommodation: { title: 'Imsouane Accommodation & Surf Villa Rooms | Ocean Nomad', description: 'Looking for accommodation in Imsouane? Explore Ocean Nomad’s five villa rooms, from shared to balcony rooms, with real photos and pricing on enquiry.', h1: 'Your room in Imsouane.' },
    surf: { title: 'Surf in Imsouane: Lessons & Surf Trip Ideas | Ocean Nomad', description: 'Meet Magic Bay and Reef Point, Ocean Nomad’s two surf shops. Explore a wide selection of surfboards and equipment, and plan your Imsouane surf stay.', h1: 'Surf in Imsouane, at your pace.' },
    activities: { title: 'Things to Do in Imsouane | Ocean Nomad Experiences', description: 'Explore things to do in Imsouane beyond surfing: Moroccan food, Atlantic sunsets, yoga and excursion ideas. Ask about options for your Morocco surf trip.', h1: 'Things to do in Imsouane.' },
    about: { title: 'Our Story & Contact in Imsouane | Ocean Nomad', description: 'Meet Ocean Nomad, its villa and two surf shops, Magic Bay and Reef Point. Discover Imsouane and get in touch about rooms, surfboards and surf equipment.', h1: 'A place. A feeling. A little freedom.' },
    book: { title: 'Enquire About Your Imsouane Stay | Ocean Nomad', description: 'Send Ocean Nomad your preferred dates, room and surf interests for an Imsouane stay. This booking enquiry is a request, not a confirmed reservation.', h1: 'Your next chapter starts here.' },
  },
  fr: {
    home: { title: 'Surf Camp et Villa à Imsouane, Maroc | Ocean Nomad', description: 'Surf et séjour à Imsouane avec Ocean Nomad. Cinq chambres de villa et deux surf shops, Magic Bay et Reef Point, pour les planches et le matériel de surf.', h1: 'Surf et séjour à Imsouane.' },
    accommodation: { title: 'Chambres et Hébergement à Imsouane | Ocean Nomad', description: 'Vous cherchez un hébergement à Imsouane ? Explorez les cinq chambres de la villa Ocean Nomad, du dortoir au balcon, avec photos réelles et tarifs sur demande.', h1: 'Votre chambre à Imsouane.' },
    surf: { title: 'Surf à Imsouane : Cours et Idées de Séjour | Ocean Nomad', description: 'Découvrez Magic Bay et Reef Point, les deux surf shops Ocean Nomad : un grand choix de planches et de matériel pour préparer votre séjour surf à Imsouane.', h1: 'Le surf à Imsouane, à votre rythme.' },
    activities: { title: 'Que Faire à Imsouane ? | Expériences Ocean Nomad', description: 'Que faire à Imsouane en dehors du surf ? Cuisine marocaine, couchers de soleil, yoga et idées d’excursions pour préparer votre séjour au Maroc.', h1: 'Que faire à Imsouane ?' },
    about: { title: 'Notre Histoire et Contact à Imsouane | Ocean Nomad', description: 'Découvrez Ocean Nomad, sa villa et ses deux surf shops, Magic Bay et Reef Point. Parlons de votre séjour à Imsouane, des planches et du matériel de surf.', h1: 'Un lieu. Une émotion. La liberté.' },
    book: { title: 'Demande de Séjour à Imsouane | Ocean Nomad', description: 'Envoyez vos dates, vos préférences de chambre et vos envies de surf à Ocean Nomad. Cette demande de séjour à Imsouane ne confirme pas une réservation.', h1: 'Votre prochaine histoire commence ici.' },
  },
};
