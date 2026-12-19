import { useState } from 'react';
import { ContactErrorDialog } from '../components/ContactErrorDialog';
import { Location } from '../components/Location';
import { Register } from '../components/Register';
import { company } from '../data/site';

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [errorState, setErrorState] = useState<{
    open: boolean;
    isLimit: boolean;
  }>({ open: false, isLimit: false });

  return (
    <main id="main" className="contact-page">
      <Register
        appointmentMode
        onSuccess={() => onNavigate('/thank-you')}
        onError={(info) =>
          setErrorState({ open: true, isLimit: Boolean(info?.isLimit) })
        }
        onBack={() => onNavigate('/')}
        imageOverlay={
          <div className="contact-image-copy">
            <p className="eyebrow">START A CONVERSATION</p>
            <h1>
              Your Future Home
              <br />
              Starts Here.
            </h1>
            <p>
              Tell us what you are looking for and when you would like to visit.
              Our team will help you take the next step.
            </p>
          </div>
        }
      />
      <section className="contact-details-band" aria-label="Contact details">
        <div className="container">
          <p className="eyebrow">REACH OUR TEAM</p>
          <div className="contact-details-grid">
            <div className="contact-detail">
              <h2>Have a question?</h2>
              <a href="tel:+855085200909">{company.phones[0]}</a>
              <a href="tel:+855069328202">{company.phones[1]}</a>
            </div>
            <div className="contact-detail">
              <h2>Email</h2>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </div>
            <div className="contact-detail">
              <h2>Visit us</h2>
              <address>
                Angkor Chey Village, Snao District,
                <br />
                Phnom Penh, Cambodia
              </address>
            </div>
          </div>
        </div>
      </section>
      <Location />

      <ContactErrorDialog
        open={errorState.open}
        isLimit={errorState.isLimit}
        onClose={() => setErrorState((prev) => ({ ...prev, open: false }))}
      />
    </main>
  );
}
