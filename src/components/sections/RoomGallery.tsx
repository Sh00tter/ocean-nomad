import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { imageFor } from '../../lib/images';
import type { Catalog } from '../../lib/catalog-schema';
import type { Lang } from '../../lib/routes';

export default function RoomGallery({ images, name, lang, photographs }: { images: string[]; name: string; lang: Lang; photographs: Catalog['photos'] }) {
  const fr = lang === 'fr';
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const image = imageFor(images[index]);
  const photo = photographs[images[index]];
  const illustrative = images.some(source => photographs[source].illustrative);
  const change = (by: number) => setIndex(value => (value + by + images.length) % images.length);
  const swipeStart = (event: TouchEvent) => {
    swiped.current = false;
    touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  };
  const swipeEnd = (event: TouchEvent) => {
    if (!touch.current || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - touch.current.x;
    const dy = event.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) { change(dx < 0 ? 1 : -1); swiped.current = true; }
    touch.current = null;
  };
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else if (dialog.current?.open) dialog.current.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, [open]);
  const alt = `${name} · ${photo.alt[lang]}${photo.illustrative ? ` · ${fr ? 'photo d’illustration, pas la chambre réelle' : 'illustrative photograph, not the actual room'}` : ''} · ${index + 1}/${images.length}`;
  return <div className="room-gallery">
    <div className="gallery-stage" onTouchStart={swipeStart} onTouchEnd={swipeEnd} onTouchCancel={() => { touch.current = null; }} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); change(event.key === 'ArrowRight' ? 1 : -1); } }}>
      <button type="button" className="gallery-main" ref={trigger} onClick={() => { if (!swiped.current) setOpen(true); swiped.current = false; }} aria-haspopup="dialog" aria-label={fr ? `Ouvrir la galerie : ${name}` : `Open gallery: ${name}`}><img key={image.src} src={image.src} srcSet={image.srcSet} sizes="(max-width: 760px) 90vw, 52vw" width={image.width} height={image.height} loading="lazy" decoding="async" alt={alt} /><span className="gallery-expand"><Expand size={15} aria-hidden="true" />{fr ? 'Agrandir' : 'View gallery'}</span></button>
      <div className="gallery-navigation"><span className="gallery-count" role="status" aria-live="polite" aria-atomic="true"><span className="sr-only">{fr ? 'Photo' : 'Photograph'} </span>{String(index + 1).padStart(2, '0')} <span aria-hidden="true">/</span><span className="sr-only">{fr ? ' sur ' : ' of '}</span> {String(images.length).padStart(2, '0')}</span><div><button type="button" aria-label={fr ? 'Photo précédente' : 'Previous photograph'} onClick={() => change(-1)}><ChevronLeft size={18} aria-hidden="true" /></button><button type="button" aria-label={fr ? 'Photo suivante' : 'Next photograph'} onClick={() => change(1)}><ChevronRight size={18} aria-hidden="true" /></button></div></div>
    </div>
    <div className="gallery-thumbs" aria-label={fr ? 'Choisir une photo' : 'Choose a photo'}>{images.map((source, i) => <button key={`${source}-${i}`} type="button" aria-pressed={i === index} aria-label={`${fr ? 'Photo' : 'Photograph'} ${i + 1}`} onClick={() => setIndex(i)}><img src={imageFor(source).thumbnail} alt="" width="160" height="107" loading="lazy" /></button>)}</div>
    <p className="image-note">{illustrative ? (fr ? 'Photos d’illustration · Les photographies réelles sont encore à fournir.' : 'Illustrative photography · Actual room photographs are still needed.') : (fr ? 'À l’intérieur d’Ocean Nomad.' : 'Inside Ocean Nomad.')}</p>
    <noscript><div className="gallery-fallback">{images.map(source => <a href={imageFor(source).src} key={source}><img src={imageFor(source).thumbnail} alt={photographs[source].alt[lang]} width="160" height="160" loading="lazy" /></a>)}</div></noscript>
    <dialog className="lightbox" ref={dialog} aria-label={name} onClose={() => { swiped.current = false; setOpen(false); trigger.current?.focus(); }} onClick={event => { if (event.target === event.currentTarget) setOpen(false); }} onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); change(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); change(-1); } }}>
      <div className="lightbox-controls"><span>{name} · {index + 1}/{images.length}</span><button type="button" aria-label={fr ? 'Photo précédente' : 'Previous photograph'} onClick={() => change(-1)}><ChevronLeft size={20} /></button><button type="button" aria-label={fr ? 'Photo suivante' : 'Next photograph'} onClick={() => change(1)}><ChevronRight size={20} /></button><button type="button" aria-label={fr ? 'Fermer la galerie' : 'Close gallery'} onClick={() => setOpen(false)}><X size={20} /></button></div>
      {open && <img key={image.src} src={image.src} srcSet={image.srcSet} sizes="95vw" width={image.width} height={image.height} alt={alt} decoding="async" onTouchStart={swipeStart} onTouchEnd={swipeEnd} />}
    </dialog>
  </div>;
}
