import { useId, useState, type SyntheticEvent } from 'react';
import type { Lang } from '../../lib/routes';
import { useTurnstile } from './useTurnstile';

export default function Newsletter({ lang }: { lang: Lang }) {
  const id = useId();
  const fr = lang === 'fr';
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const captcha = useTurnstile('newsletter');
  async function submit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!captcha.ready) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setStatus('');
    try {
      const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.get('email'), consent: data.get('consent') === 'on', website: data.get('website') || '', lang, requestId: crypto.randomUUID(), turnstileToken: captcha.token }) });
      if (!response.ok) throw new Error('submit');
      setStatus(fr ? 'Votre inscription est enregistrée. Merci !' : 'Your signup is saved. Thank you!');
      form.reset();
    } catch { setStatus(fr ? 'Envoi impossible. Veuillez réessayer.' : 'Couldn’t save your signup. Please try again.'); }
    finally { setBusy(false); captcha.reset(); }
  }
  return <form onSubmit={submit} aria-label={fr ? 'Newsletter' : 'Newsletter signup'}>
    <div className="newsletter-form"><label className="sr-only" htmlFor={`${id}-email`}>{fr ? 'Votre adresse e-mail' : 'Your email address'}</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder={fr ? 'Votre adresse e-mail' : 'Your email address'} required maxLength={254} /><button disabled={busy || !captcha.ready} type="submit">{busy ? '…' : fr ? 'S’inscrire' : 'Count me in'}</button></div>
    <div className="honeypot" aria-hidden="true"><label htmlFor={`${id}-website`}>Website</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
    <label className="newsletter-consent"><input type="checkbox" name="consent" required />{fr ? 'J’accepte de recevoir les nouvelles d’Ocean Nomad. Désinscription sur demande.' : 'I agree to receive Ocean Nomad updates. Unsubscribe by contacting us.'}</label>
    <div ref={captcha.container} />
    {captcha.error && <p className="newsletter-status" role="alert">{fr ? 'Vérification indisponible.' : 'Verification unavailable.'} <button type="button" className="text-link" onClick={captcha.retry}>{fr ? 'Réessayer' : 'Retry'}</button></p>}
    <div className="newsletter-status" role="status" aria-live="polite">{status}</div>
    <noscript>{fr ? 'Activez JavaScript pour vous inscrire.' : 'Please enable JavaScript to subscribe.'}</noscript>
  </form>;
}
