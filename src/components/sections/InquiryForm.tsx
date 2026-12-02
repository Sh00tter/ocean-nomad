import { useEffect, useId, useRef, useState, type SyntheticEvent } from 'react';
import { packages, rooms, validPackage, validRoom } from '../../data/catalog';
import { todayInMorocco, validStay } from '../../lib/dates';
import type { Lang } from '../../lib/routes';
import { useTurnstile } from './useTurnstile';

export default function InquiryForm({ lang, kind }: { lang: Lang; kind: 'booking' | 'contact' }) {
  const fr = lang === 'fr';
  const booking = kind === 'booking';
  const id = useId();
  const requestId = useRef('');
  const captcha = useTurnstile(kind);
  const [roomId, setRoomId] = useState('');
  const [packageId, setPackageId] = useState('');
  const [currency, setCurrency] = useState('MAD');
  const [ready, setReady] = useState(false);
  const [selectionWarning, setSelectionWarning] = useState(false);
  const [arrival, setArrival] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  useEffect(() => {
    if (!booking) return;
    const query = new URLSearchParams(location.search);
    if (['MAD', 'EUR', 'GBP'].includes(query.get('currency') || '')) setCurrency(query.get('currency')!);
    let selection: { roomId?: unknown; packageId?: unknown } = {};
    if (query.has('room') || query.has('package')) {
      selection = { roomId: query.get('room'), packageId: query.get('package') };
      setSelectionWarning((query.has('room') && !validRoom(selection.roomId)) || (query.has('package') && !validPackage(selection.packageId)));
    } else {
      try {
        const stored: unknown = JSON.parse(sessionStorage.getItem('ocean-nomad-selection') || '{}');
        if (stored && typeof stored === 'object') selection = stored;
      } catch { /* Optional storage can be unavailable or malformed. */ }
    }
    setRoomId(validRoom(selection.roomId) ? selection.roomId : '');
    setPackageId(validPackage(selection.packageId) ? selection.packageId : '');
    setReady(true);
  }, [booking]);
  useEffect(() => {
    if (!booking || !ready) return;
    try { sessionStorage.setItem('ocean-nomad-selection', JSON.stringify({ roomId, packageId })); } catch { /* The form works without storage. */ }
  }, [roomId, packageId, ready, booking]);
  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captcha.ready) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (booking && !validStay(String(data.get('arrival')), String(data.get('departure')))) {
      setStatus({ success: false, message: fr ? 'Choisissez un séjour de 1 à 60 nuits, dans les deux prochaines années, avec un départ après l’arrivée.' : 'Choose a 1–60 night stay within the next two years, with departure after arrival.' });
      return;
    }
    if (!requestId.current) requestId.current = crypto.randomUUID();
    const payload = { name: data.get('name'), email: data.get('email'), phone: data.get('phone') || '', message: data.get('message') || '', website: data.get('website') || '', consent: data.get('consent') === 'on', lang, requestId: requestId.current, turnstileToken: captcha.token, ...(booking ? { arrival: data.get('arrival'), departure: data.get('departure'), guests: Number(data.get('guests')), roomId, packageId, currency } : { subject: data.get('subject') }) };
    setBusy(true);
    setStatus(null);
    try {
      const response = await fetch(`/api/${kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 409) requestId.current = '';
        const message = response.status === 429 ? (fr ? 'Trop de demandes. Veuillez patienter quelques minutes.' : 'Too many requests. Please wait a few minutes before trying again.') : (fr ? 'Vérifiez les champs et réessayez. Si le problème persiste, contactez-nous.' : 'Please check your details and try again. If this continues, contact us.');
        setStatus({ success: false, message });
        return;
      }
      setStatus({ success: true, message: booking ? (fr ? `Demande enregistrée. Référence : ${result.reference}. Ceci n’est pas une confirmation de réservation. Disponibilité et tarif doivent être confirmés par Ocean Nomad.` : `Your enquiry is saved. Reference: ${result.reference}. This is not a booking confirmation. Ocean Nomad must confirm availability and pricing.`) : (fr ? 'Votre message est enregistré. Merci de nous avoir écrit.' : 'Your message is saved. Thank you for getting in touch.') });
      requestId.current = '';
    } catch { setStatus({ success: false, message: fr ? 'Connexion interrompue. Réessayez ; la même demande ne sera pas enregistrée deux fois.' : 'The connection was interrupted. Try again; the same enquiry won’t be saved twice.' }); }
    finally { setBusy(false); captcha.reset(); }
  }
  return <form className="form-panel" onSubmit={submit} aria-busy={busy}>
    <h2>{booking ? (fr ? 'Imaginons votre séjour.' : 'Let’s make a little plan.') : (fr ? 'Un petit mot ?' : 'Drop us a little note.')}</h2>
    <div className="form-grid">
      {selectionWarning && <p className="form-message error" role="status">{fr ? 'La sélection du lien est inconnue. Choisissez une option ci-dessous.' : 'That link contains an unknown selection. Please choose an option below.'}</p>}
      {booking && <>
        <div className="form-field"><label htmlFor={`${id}-arrival`}>{fr ? 'Arrivée' : 'Arrival'}</label><input id={`${id}-arrival`} type="date" name="arrival" min={todayInMorocco()} required value={arrival} onChange={event => setArrival(event.target.value)} /></div>
        <div className="form-field"><label htmlFor={`${id}-departure`}>{fr ? 'Départ' : 'Departure'}</label><input id={`${id}-departure`} type="date" name="departure" min={arrival || todayInMorocco()} required /></div>
        <div className="form-field"><label htmlFor={`${id}-guests`}>{fr ? 'Voyageurs' : 'Guests'}</label><select id={`${id}-guests`} name="guests" defaultValue="2">{Array.from({ length: 12 }, (_, i) => <option value={i + 1} key={i}>{i + 1} {fr ? (i ? 'personnes' : 'personne') : (i ? 'guests' : 'guest')}</option>)}</select></div>
        <div className="form-field"><label htmlFor={`${id}-room`}>{fr ? 'Préférence de chambre' : 'Room preference'}</label><select id={`${id}-room`} name="roomId" value={roomId} onChange={event => setRoomId(event.target.value)}><option value="">{fr ? 'À discuter ensemble' : 'Let’s decide together'}</option>{rooms.map(room => <option value={room.id} key={room.id}>{room.name[lang]}</option>)}</select></div>
        <div className="form-field full"><label htmlFor={`${id}-package`}>{fr ? 'Vos envies de surf' : 'Your kind of surf experience'}</label><select id={`${id}-package`} name="packageId" value={packageId} onChange={event => setPackageId(event.target.value)}><option value="">{fr ? 'Pas encore décidé' : 'Still daydreaming'}</option>{packages.map(item => <option value={item.id} key={item.id}>{item.name[lang]}</option>)}</select></div>
        <div className="form-field full"><label htmlFor={`${id}-currency`}>{fr ? 'Devise souhaitée pour le devis' : 'Preferred quote currency'}</label><select id={`${id}-currency`} name="currency" value={currency} onChange={event => setCurrency(event.target.value)}><option value="MAD">MAD · DH</option><option value="EUR">EUR · €</option><option value="GBP">GBP · £</option></select></div>
      </>}
      <div className="form-field"><label htmlFor={`${id}-name`}>{fr ? 'Nom complet' : 'Full name'}</label><input id={`${id}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100} /></div>
      <div className="form-field"><label htmlFor={`${id}-email`}>{fr ? 'Adresse e-mail' : 'Email address'}</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className={`form-field${booking ? ' full' : ''}`}><label htmlFor={`${id}-phone`}>{fr ? 'Téléphone · facultatif' : 'Phone · optional'}</label><input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={30} /></div>
      {!booking && <div className="form-field"><label htmlFor={`${id}-subject`}>{fr ? 'Sujet' : 'What’s on your mind?'}</label><select id={`${id}-subject`} name="subject"><option value="general">{fr ? 'Une question' : 'A little question'}</option><option value="surf">Surf</option><option value="stay">{fr ? 'Un séjour' : 'A stay'}</option><option value="privacy">{fr ? 'Mes données / désinscription' : 'My data / unsubscribe'}</option></select></div>}
      <div className="form-field full"><label htmlFor={`${id}-message`}>{fr ? 'Votre message' : 'A little more about your plans'}{booking ? (fr ? ' · facultatif' : ' · optional') : ''}</label><textarea id={`${id}-message`} name="message" rows={4} required={!booking} minLength={booking ? 0 : 10} maxLength={3000} placeholder={fr ? 'Niveau de surf, yoga, questions, envies…' : 'Surf level, yoga, questions, little daydreams…'} /></div>
      <div className="honeypot" aria-hidden="true"><label htmlFor={`${id}-website`}>Website</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="form-consent"><input name="consent" type="checkbox" required />{fr ? 'J’accepte qu’Ocean Nomad utilise ces informations pour répondre à ma demande. Aucune inscription marketing.' : 'I agree to Ocean Nomad using these details to respond to my enquiry. This does not subscribe me to marketing.'}</label>
      <div className="form-field full" ref={captcha.container} />
      {captcha.error && <p className="form-helper" role="alert">{fr ? 'Vérification indisponible.' : 'Form verification is unavailable.'} <button type="button" className="text-link" onClick={captcha.retry}>{fr ? 'Réessayer' : 'Retry'}</button></p>}
      <button className="button" type="submit" disabled={busy || !captcha.ready}>{busy ? (fr ? 'Envoi en cours…' : 'Sending your note…') : booking ? (fr ? 'Envoyer ma demande de séjour' : 'Send my stay enquiry') : (fr ? 'Envoyer mon message' : 'Send my message')}</button>
      <p className="form-helper">{booking ? (fr ? 'Aucun paiement. Aucune réservation automatique. Disponibilités et tarifs à confirmer.' : 'No payment. No automatic reservation. Availability and prices must be confirmed.') : (fr ? 'Vos informations servent uniquement à répondre à ce message.' : 'Your details are used to respond to this message.')}</p>
      {status && <p className={`form-message ${status.success ? 'success' : 'error'}`} role={status.success ? 'status' : 'alert'}>{status.message}</p>}
    </div>
    <noscript>{fr ? 'Activez JavaScript pour envoyer le formulaire.' : 'Please enable JavaScript to send this form.'}</noscript>
  </form>;
}
