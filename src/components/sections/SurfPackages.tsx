import { useState } from 'react';
import type { Catalog } from '../../lib/catalog-schema';
import { pathFor, type Lang } from '../../lib/routes';
import { formatMAD } from '../../lib/prices';

export default function SurfPackages({ lang, programmes }: { lang: Lang; programmes: Catalog['packages'] }) {
  const fr = lang === 'fr';
  const [filter, setFilter] = useState('all');
  const [currency, setCurrency] = useState('MAD');
  const filters = [{ id: 'all', name: fr ? 'Tout explorer' : 'All experiences' }, { id: 'learn', name: fr ? 'Apprendre' : 'Learn' }, { id: 'progress', name: fr ? 'Progresser' : 'Progress' }, { id: 'balance', name: fr ? 'Surf et yoga' : 'Surf & yoga' }];
  const visible = programmes.filter(item => filter === 'all' || item.category === filter);
  return <div>
    {programmes.some(item => !item.approved) && <p className="note">{fr ? 'Certaines formules sont des concepts de démonstration. Leurs durées, prix, encadrement et prestations doivent encore être validés par Ocean Nomad.' : 'Some programmes are demonstration concepts. Their durations, prices, coaching and inclusions still need Ocean Nomad’s approval.'}</p>}
    <div className="package-toolbar"><div className="filter-list" aria-label={fr ? 'Filtrer les formules' : 'Filter programmes'}>{filters.map(item => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.name}</button>)}</div><label className="currency-label">{fr ? 'Devise' : 'Currency'}<select value={currency} onChange={event => setCurrency(event.target.value)}><option value="MAD">MAD · DH</option><option value="EUR">EUR · €</option><option value="GBP">GBP · £</option></select></label></div>
    <div aria-live="polite"><p className="sr-only">{visible.length} {fr ? 'formules affichées' : 'programmes shown'}</p>{visible.map(item => <article key={item.id} className="package-item">
      <div><span className="capsule">{filters.find(f => f.id === item.category)?.name}</span><h3>{item.name[lang]}</h3></div>
      <div className="package-details"><p>{item.description[lang]}</p>{item.approved && <>
        {item.duration && <p className="programme-duration">{item.duration[lang]}</p>}
        {item.inclusions.length > 0 && <ul className="catalogue-features">{item.inclusions.map((inclusion, index) => <li key={index}>{inclusion[lang]}</li>)}</ul>}
      </>}</div>
      <div className="package-book">
        {item.approved && item.priceMAD !== null
          ? <div className="catalogue-price"><strong>{formatMAD(item.priceMAD, lang)}</strong><span>{item.priceDetails?.[lang]}</span>{currency !== 'MAD' && <span>{fr ? `Devis en ${currency} sur demande` : `${currency} quote on request`}</span>}</div>
          : <span>{fr ? `Tarif en ${currency} à confirmer` : `${currency} pricing to be confirmed`}</span>}
        <a className="button outline" href={`${pathFor('book', lang)}?package=${item.id}&currency=${currency}`}>{fr ? 'Demander cette formule' : 'Enquire about this programme'}</a>
      </div>
    </article>)}</div>
    <p className="image-note">{fr ? 'Les tarifs publiés sont en MAD. La devise choisie indique votre préférence pour le devis ; aucune conversion automatique n’est appliquée.' : 'Published prices are in MAD. Your chosen currency is a quote preference; no automatic conversion is applied.'}</p>
  </div>;
}
