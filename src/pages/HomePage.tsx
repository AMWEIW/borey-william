import { Community } from '../components/Community';
import { CustomerExperience } from '../components/CustomerExperience';
import { CustomHomeSection } from '../components/CustomHomeSection';
import { Faq } from '../components/Faq';
import { Founder } from '../components/Founder';
import { GalleryHub } from '../components/GalleryHub';
import { Hero } from '../components/Hero';
import { Intro } from '../components/Intro';
import type { LightboxItem } from '../components/Lightbox';
import { Location } from '../components/Location';
import { MobileBar } from '../components/MobileBar';
import { ProjectsSection } from '../components/ProjectsSection';
import { Villas } from '../components/Villas';
import { WhyCambodia } from '../components/WhyCambodia';

interface HomePageProps {
  onNavigate: (to: string) => void;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

export function HomePage({ onNavigate, onOpenLightbox }: HomePageProps) {
  return (
    <>
      <main id="main">
        <Hero onNavigate={onNavigate} />
        <Intro />
        <ProjectsSection
          onNavigate={onNavigate}
          onOpenLightbox={onOpenLightbox}
        />
        <Villas onNavigate={onNavigate} />
        <CustomHomeSection onNavigate={onNavigate} />
        <Community onOpenLightbox={onOpenLightbox} />
        <Location />
        <GalleryHub
          onOpenLightbox={onOpenLightbox}
          onNavigate={onNavigate}
        />
        <WhyCambodia />
        <Founder />
        <CustomerExperience onNavigate={onNavigate} />
        <Faq />
        <section className="section closing-visit" id="visit">
          <div className="container">
            <p className="eyebrow">VISIT US</p>
            <h2>Experience Borey Williams.</h2>
            <div className="closing-visit-actions">
              <button
                className="btn"
                type="button"
                onClick={() => onNavigate('/contact')}
              >
                Schedule a Visit
              </button>
              <button
                className="btn is-outline-light"
                type="button"
                onClick={() => onNavigate('/villas')}
              >
                Explore All 8 Home Designs
              </button>
            </div>
          </div>
        </section>
      </main>
      <MobileBar onNavigate={onNavigate} />
    </>
  );
}
