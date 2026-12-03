import { packages, rooms } from '../../data/catalog';
import { stayNights, validStay } from '../../lib/dates';
import type { Lang } from '../../lib/routes';

type Props = { id: string; lang: Lang; arrival: string; departure: string; guests: number; roomId: string; packageId: string; currency: string; today: string };

export default function StaySummary({ id, lang, arrival, departure, guests, roomId, packageId, currency, today }: Props) {
  const fr = lang === 'fr';
  const nights = validStay(arrival, departure, today) ? stayNights(arrival, departure) : null;
  const dates = new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  return <section className="stay-summary full" aria-labelledby={`${id}-summary`}>
    <h3 id={`${id}-summary`}>{fr ? 'Votre séjour en un coup d’œil' : 'Your stay at a glance'}</h3>
    <p className="stay-summary-dates" role="status" aria-live="polite" aria-atomic="true">
      {nights !== null
        ? <>{dates.formatRange(new Date(`${arrival}T12:00:00Z`), new Date(`${departure}T12:00:00Z`))}<br /><strong>{nights} {fr ? (nights === 1 ? 'nuit' : 'nuits') : (nights === 1 ? 'night' : 'nights')} · {guests} {fr ? (guests === 1 ? 'personne' : 'personnes') : (guests === 1 ? 'guest' : 'guests')}</strong></>
        : (fr ? 'Choisissez vos dates pour voir la durée du séjour.' : 'Choose your dates to see your stay length.')}
    </p>
    <dl>
      <div><dt>{fr ? 'Chambre' : 'Room'}</dt><dd>{rooms.find(room => room.id === roomId)?.name[lang] || (fr ? 'À discuter ensemble' : 'Let’s decide together')}</dd></div>
      <div><dt>{fr ? 'Surf' : 'Surf experience'}</dt><dd>{packages.find(item => item.id === packageId)?.name[lang] || (fr ? 'Pas encore décidé' : 'Still daydreaming')}</dd></div>
      <div><dt>{fr ? 'Devise du devis' : 'Quote currency'}</dt><dd>{currency}</dd></div>
    </dl>
    <p className="form-helper">{fr ? 'Vos préférences pour une demande. Disponibilités, tarifs et prestations restent à confirmer.' : 'Your preferences for an enquiry. Availability, prices and services still need to be confirmed.'}</p>
  </section>;
}
