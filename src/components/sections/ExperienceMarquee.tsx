import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { pathFor, type Lang } from '../../lib/routes';
import { imageFor } from '../../lib/images';

export default function ExperienceMarquee({ lang }: { lang: Lang }) {
  const fr = lang === 'fr';
  const [paused, setPaused] = useState(false);
  const frames = [
    { image: 'surfer-inside-turquoise-wave-illustration', label: fr ? 'Suivre la vague' : 'Follow the wave', href: pathFor('surf', lang), wide: true },
    { image: 'ocean-nomad-sunlit-room-amber-window-imsouane', label: fr ? 'L’esprit villa' : 'Villa state of mind', href: pathFor('accommodation', lang), actual: true },
    { image: 'desert-sand-dunes-illustration', label: 'Sandboarding', href: `${pathFor('activities', lang)}#sandboarding` },
    { image: 'desert-sand-dunes-illustration', label: fr ? 'L’envie d’aventure' : 'A little adventure', href: `${pathFor('activities', lang)}#quad-adventures`, wide: true },
    { image: 'seated-yoga-meditation-illustration', label: fr ? 'Le temps de respirer' : 'A moment to breathe', href: `${pathFor('activities', lang)}#yoga`, wide: true },
    { image: 'avocado-pomegranate-salad-illustration', label: fr ? 'Saveurs marocaines' : 'A taste of Morocco', href: `${pathFor('activities', lang)}#food` },
    { image: 'pink-sunset-rocky-shore-illustration', label: fr ? 'La dernière lumière' : 'Chasing the last light', href: `${pathFor('activities', lang)}#sunsets`, wide: true },
    { image: 'sandy-beach-sunset-illustration', label: fr ? 'Explorer les alentours' : 'Follow the coastline', href: `${pathFor('activities', lang)}#excursions` },
  ];
  return <section className="marquee-section" aria-label={fr ? 'Carnet d’inspiration' : 'A little daydreaming'}>
    <div className="marquee-heading container"><div><span className="eyebrow">{fr ? 'Une collection de petits instants' : 'A collection of little moments'}</span><h2>{fr ? 'La vie, ' : 'This is what '}<em>{fr ? 'simplement.' : 'living looks like.'}</em></h2></div><button className="marquee-controls" type="button" aria-pressed={paused} aria-label={paused ? (fr ? 'Reprendre le défilement' : 'Play photo gallery') : (fr ? 'Mettre le défilement en pause' : 'Pause photo gallery')} onClick={() => setPaused(!paused)}>{paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}</button></div>
    <div className="marquee-viewport"><div className={`marquee-track${paused ? ' paused' : ''}`}>
      {[false, true].map(duplicate => <div className="marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined} inert={duplicate || undefined}>{frames.map(frame => {
        const image = imageFor(frame.image);
        return <a key={frame.href} className={`marquee-photo${frame.wide ? ' landscape' : ''}`} href={frame.href} tabIndex={duplicate ? -1 : undefined} aria-label={frame.label}><img src={image.src} srcSet={image.srcSet} sizes={frame.wide ? '(max-width: 760px) 75vw, 420px' : '(max-width: 760px) 75vw, 290px'} width={image.width} height={image.height} alt={`${frame.label}${frame.actual ? '' : ` · ${fr ? 'photo d’illustration' : 'illustrative photo'}`}`} loading="lazy" decoding="async" /><span>{frame.label}</span></a>;
      })}</div>)}
    </div></div>
    <p className="marquee-caption container">{fr ? 'Photos réelles de la villa et images d’inspiration pour les activités. Prestations à confirmer pour vos dates.' : 'Actual villa photography alongside activity inspiration. Services are to be confirmed for your dates.'}</p>
  </section>;
}
