import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import RoomGallery from './RoomGallery';
import type { Catalog } from '../../lib/catalog-schema';
import { pathFor, type Lang } from '../../lib/routes';
import { formatMAD } from '../../lib/prices';

export default function RoomShowcase({ rooms, photographs, lang }: { rooms: Catalog['rooms']; photographs: Catalog['photos']; lang: Lang }) {
  const fr = lang === 'fr';
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const followHash = () => {
      const index = rooms.findIndex(room => `#${room.id}` === window.location.hash);
      if (index < 0) return;
      setSelected(index);
      requestAnimationFrame(() => document.getElementById('rooms')?.scrollIntoView({ block: 'start' }));
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, [rooms]);
  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>('[data-language-link]').forEach(link => { link.hash = rooms[selected].id; });
    const revealTab = () => {
      const tab = tabs.current[selected];
      const strip = tab?.parentElement;
      if (!tab || !strip) return;
      const item = tab.getBoundingClientRect();
      const bounds = strip.getBoundingClientRect();
      if (item.left < bounds.left) strip.scrollLeft -= bounds.left - item.left;
      else if (item.right > bounds.right) strip.scrollLeft += item.right - bounds.right;
    };
    revealTab();
    window.addEventListener('resize', revealTab);
    return () => window.removeEventListener('resize', revealTab);
  }, [rooms, selected]);
  function choose(index: number, focus = false) {
    setSelected(index);
    window.history.replaceState(window.history.state, '', `#${rooms[index].id}`);
    if (focus) tabs.current[index]?.focus();
  }
  return <div className="room-showcase">
    <div className="room-tabs" role="tablist" aria-label={fr ? 'Choisir une chambre' : 'Choose your room'}>
      {rooms.map((room, index) => <button key={room.id} type="button" role="tab" id={`tab-${room.id}`} aria-controls={room.id} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} ref={element => { tabs.current[index] = element; }} onClick={() => choose(index)} onKeyDown={event => {
        const next = event.key === 'ArrowRight' ? (index + 1) % rooms.length : event.key === 'ArrowLeft' ? (index - 1 + rooms.length) % rooms.length : event.key === 'Home' ? 0 : event.key === 'End' ? rooms.length - 1 : -1;
        if (next >= 0) { event.preventDefault(); choose(next, true); }
      }}><span className="room-tab-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{room.name[lang]}</span><ArrowUpRight size={16} aria-hidden="true" /></button>)}
    </div>
    {rooms.map((room, index) => <section className="room-panel" key={room.id} role="tabpanel" id={room.id} aria-labelledby={`tab-${room.id}`} hidden={index !== selected} tabIndex={0}>
      <div className="room-panel-copy">
        <span className="eyebrow">{fr ? 'Votre coin de villa' : 'Your little corner of the villa'} · {String(index + 1).padStart(2, '0')}</span>
        <h3>{room.name[lang]}<span className="room-title-dot">.</span></h3>
        <p className="room-description">{room.description[lang]}</p>
        {room.approved && <>
          {room.capacity !== null && <p className="room-capacity">{fr ? `Jusqu’à ${room.capacity} personnes` : `Up to ${room.capacity} guests`}</p>}
          {room.features.length > 0 && <ul className="room-features">{room.features.map((feature, featureIndex) => <li key={featureIndex}><Check size={15} aria-hidden="true" />{feature[lang]}</li>)}</ul>}
          {room.priceMAD !== null && <p className="catalogue-price"><strong>{formatMAD(room.priceMAD, lang)}</strong><span>{room.priceDetails?.[lang]}</span></p>}
        </>}
        <a className="button" href={`${pathFor('book', lang)}?room=${room.id}`}>{fr ? 'Cette chambre me plaît' : 'This feels like my room'}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <p className="room-enquiry-note">{fr ? 'Disponibilité et tarif sur demande.' : 'Availability and pricing on enquiry.'}</p>
        <div className="room-panel-bottom"><span>{fr ? 'Un autre angle, une autre envie.' : 'A different angle. A different feeling.'}</span><span>{String(index + 1).padStart(2, '0')} / {String(rooms.length).padStart(2, '0')}</span></div>
      </div>
      <RoomGallery name={room.name[lang]} images={room.images} photographs={photographs} lang={lang} />
    </section>)}
    <noscript><style>{'@layer base{.room-showcase .room-panel[hidden]{display:grid!important}}.room-showcase .room-tabs{display:none}.room-showcase .room-panel{margin-bottom:3rem}.room-showcase .gallery-main{pointer-events:none}.room-showcase .gallery-expand,.room-showcase .gallery-navigation,.room-showcase .gallery-thumbs{display:none}'}</style></noscript>
  </div>;
}
