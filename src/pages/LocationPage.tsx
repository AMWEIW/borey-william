import { Location } from '../components/Location';

interface LocationPageProps { onNavigate: (to: string) => void }

export function LocationPage({ onNavigate }: LocationPageProps) {
  return <main id="main" className="location-page">
    <section className="collection-hero location-page-hero">
      <img src="/_astro/community-aerial-01.webp" alt="Aerial view of the Borey Williams residential community" fetchPriority="high" />
      <div className="container collection-hero-copy"><p className="eyebrow">KAMBOL DISTRICT · PHNOM PENH</p><h1>Close to what<br /><em>matters every day.</em></h1><p>Explore the community's location and nearby destinations from the project in west Phnom Penh.</p></div>
    </section>
    <Location />
    <section className="location-visit section"><div className="container"><p className="eyebrow">SEE THE COMMUNITY IN PERSON</p><h2>Take a closer look.</h2><button className="btn" type="button" onClick={() => onNavigate('/contact')}>Schedule a visit</button></div></section>
  </main>;
}
