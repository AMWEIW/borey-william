import { Community } from '../components/Community';
import { CustomerExperience } from '../components/CustomerExperience';
import { GalleryHub } from '../components/GalleryHub';
import type { LightboxItem } from '../components/Lightbox';
import { Location } from '../components/Location';

interface LifestylePageProps {
  onNavigate: (to: string) => void;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

export function LifestylePage({
  onNavigate,
  onOpenLightbox,
}: LifestylePageProps) {
  return (
    <main id="main" className="lifestyle-page">
      <section className="lifestyle-hero">
        <img
          src="/_astro/community-street-banner.webp"
          alt="Tree-lined street in the Borey Williams community"
          fetchPriority="high"
        />
        <div className="container lifestyle-hero-copy">
          <p className="eyebrow">LIFESTYLE</p>
          <h1>Amenities</h1>
        </div>
      </section>
      <Community onOpenLightbox={onOpenLightbox} />
      <GalleryHub onOpenLightbox={onOpenLightbox} onNavigate={onNavigate} />
      <CustomerExperience onNavigate={onNavigate} />
      <Location />
      <section className="section closing-visit">
        <div className="container">
          <p className="eyebrow">VISIT US</p>
          <h2>See it for yourself.</h2>
          <button
            className="btn"
            type="button"
            onClick={() => onNavigate('/contact')}
          >
            Schedule a Visit
          </button>
        </div>
      </section>
    </main>
  );
}
