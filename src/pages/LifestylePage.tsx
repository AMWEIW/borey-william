import { Community } from '../components/Community';
import { Film } from '../components/Film';
import { Location } from '../components/Location';
import type { LightboxItem } from '../components/Lightbox';

interface LifestylePageProps {
  onNavigate: (to: string) => void;
  onOpenLightbox: (src: string, alt: string, items?: LightboxItem[], index?: number) => void;
}

export function LifestylePage({ onNavigate, onOpenLightbox }: LifestylePageProps) {
  return <main id="main" className="lifestyle-page">
    <section className="lifestyle-hero">
      <img src="/_astro/community-street-banner.webp" alt="Tree-lined street in the Borey Williams community" fetchPriority="high" />
      <div className="container lifestyle-hero-copy"><p className="eyebrow">LIFE AT BOREY WILLIAMS</p><h1>Room to live.<br /><em>Space to grow.</em></h1><p>A welcoming residential community in west Phnom Penh, photographed as it stands today.</p></div>
    </section>
    <Community onOpenLightbox={onOpenLightbox} />
    <Film onNavigate={onNavigate} />
    <Location />
    <section className="section closing-visit"><div className="container"><p className="eyebrow">COME EXPERIENCE IT</p><h2>Your next chapter<br /><em>starts here.</em></h2><button className="btn" type="button" onClick={() => onNavigate('/contact')}>Schedule a visit</button></div></section>
  </main>;
}
