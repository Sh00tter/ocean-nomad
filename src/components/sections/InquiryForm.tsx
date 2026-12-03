import { useEffect, useId, useRef, useState, type SyntheticEvent } from 'react';
import { packages, rooms, validPackage, validRoom } from '../../data/catalog';
import { stayDateBounds, todayInMorocco, validStay } from '../../lib/dates';
import { inquiryFieldErrors } from '../../lib/inquiry-errors';
import type { Lang } from '../../lib/routes';
import StaySummary from './StaySummary';
import { useTurnstile } from './useTurnstile';

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p className="field-error" id={id}>{message}</p> : null;
}

export default function InquiryForm({ lang, kind }: { lang: Lang; kind: 'booking' | 'contact' }) {
  const fr = lang === 'fr';
  const booking = kind === 'booking';
  const id = useId();
  const request = useRef<{ id: string; content: string } | null>(null);
  const sending = useRef(false);
  const captcha = useTurnstile(kind);
  const [roomId, setRoomId] = useState('');
  const [packageId, setPackageId] = useState('');
  const [currency, setCurrency] = useState('MAD');
  const [ready, setReady] = useState(false);
  const [selectionWarning, setSelectionWarning] = useState(false);
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState(2);
  const [today, setToday] = useState('');
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const bounds = today ? stayDateBounds(arrival, today) : undefined;
  const dateError = today && arrival && departure && !validStay(arrival, departure, today)
    ? (fr ? 'Choisissez un séjour de 1 à 60 nuits, dans les deux prochaines années, avec un départ après l’arrivée.' : 'Choose a 1–60 night stay within the next two years, with departure after arrival.') : '';
  function fieldProps(name: string) {
    const invalid = Boolean(errors[name] || (name === 'departure' && dateError));
    return {
      'aria-invalid': invalid || undefined,
      'aria-describedby': [booking && ['arrival', 'departure'].includes(name) ? `${id}-stay-help` : '', invalid ? `${id}-${name}-error` : ''].filter(Boolean).join(' ') || undefined,
    };
  }
  function showErrors(form: HTMLFormElement, next: Record<string, string>) {
    setErrors(next);
    const first = Array.from(form.elements).find(element => element instanceof HTMLElement && 'name' in element && Object.hasOwn(next, String(element.name)));
    requestAnimationFrame(() => { if (first instanceof HTMLElement) first.focus(); });
  }
  useEffect(() => {
    if (!booking) return;
    // Static HTML may have been built days ago; date limits refresh in the browser.
    const refresh = () => setToday(todayInMorocco());
    refresh();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => { window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh); };
  }, [booking]);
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
    if (sending.current || !captcha.ready) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (booking && !validStay(String(data.get('arrival')), String(data.get('departure')))) {
      setToday(todayInMorocco());
      showErrors(form, inquiryFieldErrors(['departure'], lang, booking));
      setStatus({ success: false, message: fr ? 'Vérifiez vos dates de séjour.' : 'Please check your stay dates.' });
      return;
    }
    const details = { name: data.get('name'), email: data.get('email'), phone: data.get('phone') || '', message: data.get('message') || '', website: data.get('website') || '', consent: data.get('consent') === 'on', lang, ...(booking ? { arrival: data.get('arrival'), departure: data.get('departure'), guests: Number(data.get('guests')), roomId, packageId, currency } : { subject: data.get('subject') }) };
    // Keep retries of unchanged details on the same ID, including after a lost response.
    // Guest details remain in memory and are never written to browser storage.
    const content = JSON.stringify(details);
    if (request.current?.content !== content) request.current = { id: crypto.randomUUID(), content };
    const payload = { ...details, requestId: request.current.id, turnstileToken: captcha.token };
    sending.current = true;
    setBusy(true);
    setStatus(null);
    setErrors({});
    try {
      const response = await fetch(`/api/${kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 409) request.current = null;
        const fieldErrors = response.status === 400 && result.error === 'invalid_fields' ? inquiryFieldErrors(result.fields, lang, booking) : {};
        if (Object.keys(fieldErrors).length) showErrors(form, fieldErrors);
        const message = response.status === 429
          ? (fr ? 'Trop de demandes. Veuillez patienter quelques minutes.' : 'Too many requests. Please wait a few minutes before trying again.')
          : result.error === 'verification_failed'
            ? (fr ? 'Effectuez à nouveau la vérification du formulaire, puis réessayez.' : 'Please complete form verification again, then retry.')
            : response.status === 409
              ? (fr ? 'Les détails ont changé. Veuillez envoyer à nouveau votre demande.' : 'The details have changed. Please send your enquiry again.')
              : Object.keys(fieldErrors).length
                ? (fr ? 'Vérifiez les champs indiqués ci-dessus, puis réessayez.' : 'Please correct the highlighted fields above, then try again.')
                : (fr ? 'Impossible d’enregistrer votre demande pour le moment. Réessayez dans quelques minutes.' : 'We couldn’t save your enquiry right now. Please try again in a few minutes.');
        setStatus({ success: false, message });
        return;
      }
      setStatus({ success: true, message: booking ? (fr ? `Demande enregistrée. Référence : ${result.reference}. Ceci n’est pas une confirmation de réservation. Disponibilité et tarif doivent être confirmés par Ocean Nomad.` : `Your enquiry is saved. Reference: ${result.reference}. This is not a booking confirmation. Ocean Nomad must confirm availability and pricing.`) : (fr ? 'Votre message est enregistré. Merci de nous avoir écrit.' : 'Your message is saved. Thank you for getting in touch.') });
      request.current = null;
    } catch { setStatus({ success: false, message: fr ? 'Connexion interrompue. Réessayez ; la même demande ne sera pas enregistrée deux fois.' : 'The connection was interrupted. Try again; the same enquiry won’t be saved twice.' }); }
    finally { sending.current = false; setBusy(false); captcha.reset(); }
  }
  return <form className="form-panel" onSubmit={submit} aria-busy={busy} onChange={event => {
    const target: EventTarget = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
    const name = target.name;
    if (errors[name]) setErrors(previous => { const next = { ...previous }; delete next[name]; return next; });
    if (status) setStatus(null);
  }}>
    <h2>{booking ? (fr ? 'Imaginons votre séjour.' : 'Let’s make a little plan.') : (fr ? 'Un petit mot ?' : 'Drop us a little note.')}</h2>
    <fieldset className="form-grid" disabled={busy}>
      <legend className="sr-only">{booking ? (fr ? 'Détails de votre demande de séjour' : 'Your stay enquiry details') : (fr ? 'Détails de votre message' : 'Your message details')}</legend>
      {selectionWarning && <p className="form-message error" role="status">{fr ? 'La sélection du lien est inconnue. Choisissez une option ci-dessous.' : 'That link contains an unknown selection. Please choose an option below.'}</p>}
      {booking && <>
        <div className="form-field"><label htmlFor={`${id}-arrival`}>{fr ? 'Arrivée' : 'Arrival'}</label><input id={`${id}-arrival`} type="date" name="arrival" min={bounds?.earliestArrival} max={bounds?.latestArrival} required value={arrival} onChange={event => setArrival(event.target.value)} {...fieldProps('arrival')} /><FieldError id={`${id}-arrival-error`} message={errors.arrival} /></div>
        <div className="form-field"><label htmlFor={`${id}-departure`}>{fr ? 'Départ' : 'Departure'}</label><input id={`${id}-departure`} type="date" name="departure" min={bounds?.earliestDeparture} max={bounds?.latestDeparture} required value={departure} onChange={event => setDeparture(event.target.value)} {...fieldProps('departure')} /><FieldError id={`${id}-departure-error`} message={errors.departure || dateError} /></div>
        <p className="form-helper" id={`${id}-stay-help`}>{fr ? 'De 1 à 60 nuits, dans les deux prochaines années. Choisissez le départ après l’arrivée.' : '1–60 nights within the next two years. Choose a departure after arrival.'}</p>
        <div className="form-field"><label htmlFor={`${id}-guests`}>{fr ? 'Voyageurs' : 'Guests'}</label><select id={`${id}-guests`} name="guests" value={guests} onChange={event => setGuests(Number(event.target.value))} {...fieldProps('guests')}>{Array.from({ length: 12 }, (_, i) => <option value={i + 1} key={i}>{i + 1} {fr ? (i ? 'personnes' : 'personne') : (i ? 'guests' : 'guest')}</option>)}</select><FieldError id={`${id}-guests-error`} message={errors.guests} /></div>
        <div className="form-field"><label htmlFor={`${id}-room`}>{fr ? 'Préférence de chambre' : 'Room preference'}</label><select id={`${id}-room`} name="roomId" value={roomId} onChange={event => setRoomId(event.target.value)} {...fieldProps('roomId')}><option value="">{fr ? 'À discuter ensemble' : 'Let’s decide together'}</option>{rooms.map(room => <option value={room.id} key={room.id}>{room.name[lang]}</option>)}</select><FieldError id={`${id}-roomId-error`} message={errors.roomId} /></div>
        <div className="form-field full"><label htmlFor={`${id}-package`}>{fr ? 'Vos envies de surf' : 'Your kind of surf experience'}</label><select id={`${id}-package`} name="packageId" value={packageId} onChange={event => setPackageId(event.target.value)} {...fieldProps('packageId')}><option value="">{fr ? 'Pas encore décidé' : 'Still daydreaming'}</option>{packages.map(item => <option value={item.id} key={item.id}>{item.name[lang]}</option>)}</select><FieldError id={`${id}-packageId-error`} message={errors.packageId} /></div>
        <div className="form-field full"><label htmlFor={`${id}-currency`}>{fr ? 'Devise souhaitée pour le devis' : 'Preferred quote currency'}</label><select id={`${id}-currency`} name="currency" value={currency} onChange={event => setCurrency(event.target.value)} {...fieldProps('currency')}><option value="MAD">MAD · DH</option><option value="EUR">EUR · €</option><option value="GBP">GBP · £</option></select><FieldError id={`${id}-currency-error`} message={errors.currency} /></div>
        <StaySummary id={id} lang={lang} arrival={arrival} departure={departure} guests={guests} roomId={roomId} packageId={packageId} currency={currency} today={today} />
      </>}
      <div className="form-field"><label htmlFor={`${id}-name`}>{fr ? 'Nom complet' : 'Full name'}</label><input id={`${id}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100} {...fieldProps('name')} /><FieldError id={`${id}-name-error`} message={errors.name} /></div>
      <div className="form-field"><label htmlFor={`${id}-email`}>{fr ? 'Adresse e-mail' : 'Email address'}</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} {...fieldProps('email')} /><FieldError id={`${id}-email-error`} message={errors.email} /></div>
      <div className={`form-field${booking ? ' full' : ''}`}><label htmlFor={`${id}-phone`}>{fr ? 'Téléphone · facultatif' : 'Phone · optional'}</label><input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={30} {...fieldProps('phone')} /><FieldError id={`${id}-phone-error`} message={errors.phone} /></div>
      {!booking && <div className="form-field"><label htmlFor={`${id}-subject`}>{fr ? 'Sujet' : 'What’s on your mind?'}</label><select id={`${id}-subject`} name="subject" {...fieldProps('subject')}><option value="general">{fr ? 'Une question' : 'A little question'}</option><option value="surf">Surf</option><option value="stay">{fr ? 'Un séjour' : 'A stay'}</option><option value="privacy">{fr ? 'Mes données / désinscription' : 'My data / unsubscribe'}</option></select><FieldError id={`${id}-subject-error`} message={errors.subject} /></div>}
      <div className="form-field full"><label htmlFor={`${id}-message`}>{fr ? 'Votre message' : 'A little more about your plans'}{booking ? (fr ? ' · facultatif' : ' · optional') : ''}</label><textarea id={`${id}-message`} name="message" rows={4} required={!booking} minLength={booking ? 0 : 10} maxLength={3000} placeholder={fr ? 'Niveau de surf, yoga, questions, envies…' : 'Surf level, yoga, questions, little daydreams…'} {...fieldProps('message')} /><FieldError id={`${id}-message-error`} message={errors.message} /></div>
      <div className="honeypot" aria-hidden="true"><label htmlFor={`${id}-website`}>Website</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="form-consent"><input name="consent" type="checkbox" required {...fieldProps('consent')} />{fr ? 'J’accepte qu’Ocean Nomad utilise ces informations pour répondre à ma demande. Aucune inscription marketing.' : 'I agree to Ocean Nomad using these details to respond to my enquiry. This does not subscribe me to marketing.'}</label>
      {errors.consent && <div className="full"><FieldError id={`${id}-consent-error`} message={errors.consent} /></div>}
      <div className="form-field full" ref={captcha.container} />
      {captcha.error && <p className="form-helper" role="alert">{fr ? 'Vérification indisponible.' : 'Form verification is unavailable.'} <button type="button" className="text-link" onClick={captcha.retry}>{fr ? 'Réessayer' : 'Retry'}</button></p>}
      <button className="button" type="submit" disabled={busy || !captcha.ready}>{busy ? (fr ? 'Envoi en cours…' : 'Sending your note…') : booking ? (fr ? 'Envoyer ma demande de séjour' : 'Send my stay enquiry') : (fr ? 'Envoyer mon message' : 'Send my message')}</button>
      <p className="form-helper">{booking ? (fr ? 'Aucun paiement. Aucune réservation automatique. Disponibilités et tarifs à confirmer.' : 'No payment. No automatic reservation. Availability and prices must be confirmed.') : (fr ? 'Vos informations servent uniquement à répondre à ce message.' : 'Your details are used to respond to this message.')}</p>
      {status && <p className={`form-message ${status.success ? 'success' : 'error'}`} role={status.success ? 'status' : 'alert'}>{status.message}</p>}
    </fieldset>
    <noscript>{fr ? 'Activez JavaScript pour envoyer le formulaire.' : 'Please enable JavaScript to send this form.'}</noscript>
  </form>;
}
