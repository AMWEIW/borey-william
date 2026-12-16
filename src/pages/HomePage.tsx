import { Community } from '../components/Community';
import { Faq } from '../components/Faq';
import { Film } from '../components/Film';
import { Founder } from '../components/Founder';
import { Hero } from '../components/Hero';
import { Intro } from '../components/Intro';
import type { LightboxItem } from '../components/Lightbox';
import { Location } from '../components/Location';
import { MobileBar } from '../components/MobileBar';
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
        <Villas onOpenLightbox={onOpenLightbox} onNavigate={onNavigate} />
        <Film onNavigate={onNavigate} />
        <Community onOpenLightbox={onOpenLightbox} />
        <WhyCambodia />
        <Founder />
        <Location />
        <Faq />
        <section className="section closing-visit" id="visit">
          <div className="container">
            <p className="eyebrow">YOUR FUTURE HOME STARTS HERE</p>
            <h2>Your next chapter<br /><em>starts here.</em></h2>
            <p>Come see the homes, the streets, and the community for yourself.</p>
            <button className="btn" type="button" onClick={() => onNavigate('/contact')}>Schedule a visit</button>
          </div>
        </section>
      </main>
      <MobileBar onNavigate={onNavigate} />
    </>
  );
}
