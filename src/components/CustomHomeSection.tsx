import { CUSTOM_HOME_SERVICE } from '../data/villas';
import { setInterest, setVillaInterest } from '../utils/attribution';

interface CustomHomeSectionProps {
  onNavigate: (to: string) => void;
}

export function CustomHomeSection({ onNavigate }: CustomHomeSectionProps) {
  return (
    <section className="section is-mist custom-home-section" id="custom-home">
      <div className="container">
        <div className="custom-home-card">
          <div className="custom-home-media">
            <img
              src={CUSTOM_HOME_SERVICE.image.src}
              alt={CUSTOM_HOME_SERVICE.image.alt}
              loading="lazy"
            />
          </div>
          <div className="custom-home-body">
            <p className="eyebrow">{CUSTOM_HOME_SERVICE.eyebrow}</p>
            <h2 className="section-title is-left">
              {CUSTOM_HOME_SERVICE.title}
            </h2>
            <p className="custom-home-subtitle">
              {CUSTOM_HOME_SERVICE.subtitle}
            </p>
            <p className="custom-home-desc">
              {CUSTOM_HOME_SERVICE.description}
            </p>
            <ul className="custom-home-list">
              {CUSTOM_HOME_SERVICE.highlights.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="custom-home-actions">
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
                Consult on a Custom Home
              </button>
              <a
                className="btn is-outline"
                href="/custom-home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/custom-home');
                }}
              >
                Explore Custom Home Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
