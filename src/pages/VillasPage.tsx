import { useMemo, useState } from 'react';
import { VILLAS } from '../data/villas';

interface VillasPageProps { onNavigate: (to: string) => void }

export function VillasPage({ onNavigate }: VillasPageProps) {
  const [query, setQuery] = useState('');
  const villas = useMemo(() => VILLAS.filter((villa) => villa.name.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  return <main id="main" className="villas-page">
    <section className="collection-hero">
      <img src="/_astro/legacy-villa-card.webp" alt="Legacy Villa framed by landscaped greenery" fetchPriority="high" />
      <div className="container collection-hero-copy"><p className="eyebrow">THE BOREY WILLIAMS COLLECTION</p><h1>Homes with a sense<br /><em>of belonging.</em></h1><p>Seven individual designs, thoughtfully made for life in Phnom Penh.</p></div>
    </section>
    <section className="section villas-directory"><div className="container">
      <div className="directory-intro"><div><p className="eyebrow">FIND YOUR PLACE</p><h2>Explore the collection</h2></div><label className="villa-search"><span className="visually-hidden">Search villa models</span><input type="search" placeholder="Search villa names" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
      <div className="directory-list">{villas.map((villa, index) => <article className="directory-item" key={villa.id}>
        <a className="directory-image" href={`/villas/${villa.id}`} onClick={(event) => { event.preventDefault(); onNavigate(`/villas/${villa.id}`); }}><img src={villa.cardImage.src} alt={villa.cardImage.alt} loading="lazy"/><span>0{index + 1}</span></a>
        <div className="directory-copy"><p className="eyebrow">{villa.bedrooms} BEDROOMS <span>·</span> {villa.bathrooms} BATHROOMS</p><h2>{villa.name}</h2><p>{villa.descriptor}</p><dl><div><dt>Built area</dt><dd>{villa.builtArea}</dd></div><div><dt>Land</dt><dd>{villa.lotSize}</dd></div><div><dt>From</dt><dd>{villa.price}</dd></div></dl><a className="text-link" href={`/villas/${villa.id}`} onClick={(event) => { event.preventDefault(); onNavigate(`/villas/${villa.id}`); }}>Explore this home <span aria-hidden="true">↗</span></a></div>
      </article>)}</div>
      {villas.length === 0 && <p className="directory-empty">No villas match “{query}”. Try another name.</p>}
    </div></section>
  </main>;
}
