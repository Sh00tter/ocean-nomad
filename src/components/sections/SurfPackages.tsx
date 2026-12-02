import { useState } from 'react';
import { packages } from '../../data/catalog';
import { pathFor, type Lang } from '../../lib/routes';

export default function SurfPackages({ lang }: { lang: Lang }) {
  const fr = lang === 'fr';
  const [filter, setFilter] = useState('all');
  const [currency, setCurrency] = useState('MAD');
  const filters = [{ id: 'all', name: fr ? 'Tout explorer' : 'All experiences' }, { id: 'learn', name: fr ? 'Apprendre' : 'Learn' }, { id: 'progress', name: fr ? 'Progresser' : 'Progress' }, { id: 'balance', name: fr ? 'Surf et yoga' : 'Surf & yoga' }];
  const visible = packages.filter(item => filter === 'all' || item.category === filter);
  return <div>
    <p className="note">{fr ? 'Formules de démonstration. Durées, prix, encadrement, matériel et prestations doivent être validés par Ocean Nomad. Aucune formule n’est confirmée à ce stade.' : 'Demonstration programmes. Durations, prices, coaching, equipment and inclusions require Ocean Nomad’s approval. No programme is confirmed yet.'}</p>
    <div className="package-toolbar"><div className="filter-list" aria-label={fr ? 'Filtrer les formules' : 'Filter programmes'}>{filters.map(item => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.name}</button>)}</div><label className="currency-label">{fr ? 'Devise' : 'Currency'}<select value={currency} onChange={event => setCurrency(event.target.value)}><option value="MAD">MAD · DH</option><option value="EUR">EUR · €</option><option value="GBP">GBP · £</option></select></label></div>
    <div aria-live="polite"><p className="sr-only">{visible.length} {fr ? 'formules affichées' : 'programmes shown'}</p>{visible.map(item => <article key={item.id} className="package-item"><div><span className="capsule">{filters.find(f => f.id === item.category)?.name}</span><h3>{item.name[lang]}</h3></div><p>{item.description[lang]}</p><div className="package-book"><span>{fr ? `Tarif en ${currency} à confirmer` : `${currency} pricing to be confirmed`}</span><a className="button outline" href={`${pathFor('book', lang)}?package=${item.id}&currency=${currency}`}>{fr ? 'Demander cette formule' : 'Enquire about this programme'}</a></div></article>)}</div>
    <p className="image-note">{fr ? 'Aucun tarif ou taux de change n’a été inventé. La devise choisie indique la monnaie de votre demande.' : 'No prices or exchange rates have been invented. Your chosen currency indicates your quote preference.'}</p>
  </div>;
}
