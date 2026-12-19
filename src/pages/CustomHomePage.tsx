import { CustomHomeSection } from '../components/CustomHomeSection';
import { setInterest, setVillaInterest } from '../utils/attribution';

interface CustomHomePageProps {
  onNavigate: (to: string) => void;
}

const CUSTOM_STEPS = [
  {
    num: '01',
    title: 'Plot & Vision Consultation',
    body: 'Meet our Phnom Penh architectural and sales team to review available lots at Borey Williams Angkor Chey, including expanded or combined parcels.',
  },
  {
    num: '02',
    title: 'Floor Plan Tailoring',
    body: 'Adapt an existing Borey Williams model or configure custom rooms—such as a home office, dual kitchens, game room, extra bedrooms, or private pool.',
  },
  {
    num: '03',
    title: 'Interior Finishes & Upgrades',
    body: 'Select kitchen island layouts, cabinetry, lighting packages, bathroom fittings, and smart-home provisions before structural milestones.',
  },
  {
    num: '04',
    title: 'Milestone Build & Handover',
    body: 'Track construction step by step with milestone payments and receive your finished custom residence with full title or registered trust documentation.',
  },
] as const;

export function CustomHomePage({ onNavigate }: CustomHomePageProps) {
  return (
    <main id="main" className="custom-home-page">
      <section className="collection-hero">
        <img
          src="/_astro/california-villa-exterior-02.webp"
          alt="Custom-designed Borey Williams residence"
          fetchPriority="high"
        />
        <div className="container collection-hero-copy">
          <p className="eyebrow">BESPOKE ARCHITECTURE · ANGKOR CHEY</p>
          <h1>
            Your home,
            <br />
            <em>tailored around you.</em>
          </h1>
          <p>
            Work directly with Borey Williams to customize room layouts, plot
            sizes, and interior finishes within a finished gated community.
          </p>
        </div>
      </section>

      <CustomHomeSection onNavigate={onNavigate} />

      <section className="section">
        <div className="container">
          <div className="custom-steps-head">
            <p className="eyebrow">HOW CUSTOM BUILDS WORK</p>
            <h2 className="section-title is-left">From Brief to Handover</h2>
          </div>
          <ol className="custom-steps-grid">
            {CUSTOM_STEPS.map((step) => (
              <li className="custom-step-card" key={step.num}>
                <span className="numeral">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="custom-steps-cta">
            <button
              type="button"
              className="btn"
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    'bw.project',
                    'Custom Home Consultation',
                  );
                } catch {
                  // Ignore storage error
                }
                setVillaInterest('custom-home');
                setInterest('custom-home');
                onNavigate('/contact');
              }}
            >
              Schedule a Custom Home Consultation
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
