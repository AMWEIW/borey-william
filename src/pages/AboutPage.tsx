import { Founder } from '../components/Founder';
import { Intro } from '../components/Intro';

interface AboutPageProps { onNavigate: (to: string) => void }

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main id="main" className="about-page">
      <section className="about-hero">
        <img src="/_astro/community-street-banner.webp" alt="A completed, tree-lined Borey Williams community street" fetchPriority="high" />
        <div className="container about-hero-copy"><p className="eyebrow">BOREY WILLIAMS · PHNOM PENH</p><h1>More Than a Home.<br />A Better Way of Living.</h1><p>Thoughtfully designed homes and a welcoming community, grounded in the lived experience of Borey Williams residents.</p></div>
      </section>
      <Intro />
      <Founder />
      <section className="section about-cta"><div className="container"><h2>Your Dream. Your Home. Your Future.</h2><p>Explore our homes and arrange a visit with our team.</p><button className="btn" type="button" onClick={() => onNavigate('/contact')}>Schedule a Visit</button></div></section>
    </main>
  );
}
