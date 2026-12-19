import {
  AFTER_SALES_SERVICES,
  HOMEOWNER_EXPERIENCE_PILLARS,
  company,
} from '../data/site';

interface CustomerExperienceProps {
  onNavigate: (to: string) => void;
}

export function CustomerExperience({ onNavigate }: CustomerExperienceProps) {
  return (
    <section
      className="section is-mist customer-experience"
      id="customer-experience"
    >
      <div className="container">
        <div className="experience-head reveal">
          <div>
            <p className="eyebrow">HOMEOWNER EXPERIENCE &amp; SUPPORT</p>
            <h2 className="section-title is-left">
              BUILT FOR CONFIDENCE BEFORE &amp; AFTER HANDOVER
            </h2>
          </div>
          <p className="experience-lede">
            With 521 delivered residences across Borey Williams communities, our
            reputation rests on finished homes you can inspect in person and a
            dedicated support team after you receive your keys.
          </p>
        </div>

        <div className="experience-grid">
          <div className="experience-col">
            <p className="eyebrow">VERIFIED HOMEOWNER PRIORITIES</p>
            <h3 className="experience-subtitle">
              What Buyers Value Across Borey Williams
            </h3>
            <ul className="experience-pillars">
              {HOMEOWNER_EXPERIENCE_PILLARS.map((item) => (
                <li className="experience-pillar" key={item.num}>
                  <span className="experience-num">{item.num}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="fine experience-note">
              Looking for verified resident stories? Ask our team during your
              visit or video tour to walk completed neighborhoods and meet the
              community firsthand.
            </p>
          </div>

          <div className="experience-col">
            <p className="eyebrow">AFTER-SALES &amp; CUSTOMER CARE</p>
            <h3 className="experience-subtitle">
              Support That Continues After Handover
            </h3>
            <ul className="aftersales-list">
              {AFTER_SALES_SERVICES.map((service) => (
                <li className="aftersales-item" key={service.title}>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </li>
              ))}
            </ul>

            <div className="support-box">
              <div>
                <p className="eyebrow">DIRECT CUSTOMER SUPPORT</p>
                <p className="support-phones">
                  <a href="tel:+855085200909">{company.phones[0]}</a>
                  <span>·</span>
                  <a href="tel:+855069328202">{company.phones[1]}</a>
                  <span>·</span>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </p>
              </div>
              <button
                type="button"
                className="btn is-outline"
                onClick={() => onNavigate('/contact')}
              >
                Speak with Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
