import { CustomerExperience } from '../components/CustomerExperience';
import { Founder } from '../components/Founder';
import { Intro } from '../components/Intro';

interface AboutPageProps {
  onNavigate: (to: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main id="main" className="about-page">
      <section className="about-hero">
        <img
          src="/_astro/community-street-banner.webp"
          alt="A completed, tree-lined Borey Williams community street"
          fetchPriority="high"
        />
        <div className="container about-hero-copy">
          <p className="eyebrow">BOREY WILLIAMS · PHNOM PENH</p>
          <h1>
            American Design.
            <br />
            <em>Built in Cambodia.</em>
          </h1>
          <p>
            Thoughtfully master-planned gated communities and residential villas
            grounded in over eight years of verified delivery.
          </p>
        </div>
      </section>
      <Intro />
      <Founder />
      <CustomerExperience onNavigate={onNavigate} />
      <section className="section about-cta">
        <div className="container">
          <h2>Explore Our Communities &amp; Homes</h2>
          <p>
            Compare our residential developments and schedule a private in-person
            or live video visit with our sales team.
          </p>
          <div className="about-cta-actions">
            <button
              className="btn"
              type="button"
              onClick={() => onNavigate('/contact')}
            >
              Schedule a Visit
            </button>
            <button
              className="btn is-outline"
              type="button"
              onClick={() => onNavigate('/projects')}
            >
              Explore Our Projects
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
