import type { Lang } from './routes';

export function inquiryFieldErrors(fields: unknown, lang: Lang, booking: boolean): Record<string, string> {
  const fr = lang === 'fr';
  const messages: Record<string, string> = {
    arrival: fr ? 'Choisissez une arrivée dans les deux prochaines années.' : 'Choose an arrival within the next two years.',
    departure: fr ? 'Choisissez un départ 1 à 60 nuits après l’arrivée, dans les deux prochaines années.' : 'Choose a departure 1–60 nights after arrival, within the next two years.',
    guests: fr ? 'Choisissez entre 1 et 12 voyageurs.' : 'Choose between 1 and 12 guests.',
    roomId: fr ? 'Choisissez une chambre dans la liste.' : 'Choose a room from the list.',
    packageId: fr ? 'Choisissez une formule dans la liste.' : 'Choose a programme from the list.',
    currency: fr ? 'Choisissez MAD, EUR ou GBP.' : 'Choose MAD, EUR or GBP.',
    name: fr ? 'Indiquez votre nom complet (2 à 100 caractères).' : 'Enter your full name (2–100 characters).',
    email: fr ? 'Indiquez une adresse e-mail valide.' : 'Enter a valid email address.',
    phone: fr ? 'Utilisez un numéro tel que +212 600 000 000, ou laissez ce champ vide.' : 'Use a phone number such as +212 600 000 000, or leave this blank.',
    message: booking
      ? (fr ? 'Limitez le message à 3 000 caractères, sans caractères de contrôle.' : 'Keep your message within 3,000 characters, without control characters.')
      : (fr ? 'Écrivez un message de 10 à 3 000 caractères, sans caractères de contrôle.' : 'Write a message of 10–3,000 characters, without control characters.'),
    subject: fr ? 'Choisissez un sujet dans la liste.' : 'Choose a subject from the list.',
    consent: fr ? 'Votre accord est nécessaire pour traiter cette demande.' : 'Your consent is needed to handle this enquiry.',
  };
  // Use only known field names and our own copy, never server-provided HTML or messages.
  return Object.fromEntries(Array.isArray(fields) ? fields.filter((field): field is string => typeof field === 'string' && Object.hasOwn(messages, field)).map(field => [field, messages[field]]) : []);
}
