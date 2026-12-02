import { useEffect, useRef, useState } from 'react';
type Api = { render: (element: HTMLElement, options: Record<string, unknown>) => string; remove: (id: string) => void; reset: (id: string) => void; };
declare global { interface Window { turnstile?: Api; } }
let configuration: Promise<{ siteKey: string } | null> | undefined;
let script: Promise<Api> | undefined;
function getConfiguration() {
  if (!configuration) configuration = fetch('/api/health', { cache: 'no-store' }).then(async response => {
    if (!response.ok) throw new Error('unavailable');
    const result = await response.json();
    return result.turnstile as { siteKey: string } | null;
  }).catch(error => { configuration = undefined; throw error; });
  return configuration;
}
function loadScript() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!script) script = new Promise<Api>((resolve, reject) => {
    const element = document.createElement('script');
    element.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    element.async = true;
    element.defer = true;
    element.onload = () => window.turnstile ? resolve(window.turnstile) : reject(new Error('unavailable'));
    element.onerror = () => reject(new Error('unavailable'));
    document.head.append(element);
  }).catch(error => { script = undefined; throw error; });
  return script;
}
export function useTurnstile(action: 'booking' | 'contact' | 'newsletter') {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setError(false);
    getConfiguration().then(async config => {
      if (cancelled) return;
      if (!config) { setReady(true); return; }
      const api = await loadScript();
      if (cancelled || !container.current) return;
      widget.current = api.render(container.current, {
        sitekey: config.siteKey, action, theme: 'light', size: 'flexible',
        callback: (value: string) => { setToken(value); setReady(true); setError(false); },
        'expired-callback': () => { setToken(''); setReady(false); },
        'error-callback': () => { setToken(''); setReady(false); setError(true); },
      });
    }).catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; if (widget.current !== null) { window.turnstile?.remove(widget.current); widget.current = null; } };
  }, [action, attempt]);
  return { container, token, ready, error, retry: () => setAttempt(value => value + 1), reset: () => { if (widget.current !== null) { setToken(''); setReady(false); window.turnstile?.reset(widget.current); } } };
}
