import { Location } from '../components/Location';
import { Register } from '../components/Register';

interface ContactPageProps { onNavigate: (to: string) => void }

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <main id="main" className="contact-page">
      <Register
        appointmentMode
        onSuccess={() => onNavigate('/thank-you')}
        onBack={() => onNavigate('/')}
        imageOverlay={
          <div className="contact-image-copy">
            <p className="eyebrow">START A CONVERSATION</p>
            <h1>Your Future Home<br />Starts Here.</h1>
            <p>Tell us what you are looking for and when you would like to visit. Our team will help you take the next step.</p>
          </div>
        }
      />
      <section className="contact-details-band" aria-label="Contact details">
        <div className="container">
          <p className="eyebrow">REACH OUR TEAM</p>
          <div className="contact-details-grid">
            <div className="contact-detail">
              <h2>Have a question?</h2>
              <a href="tel:+855085200909">+(855) 085 200 909</a>
              <a href="tel:+855069328202">+(855) 069 32 82 02</a>
            </div>
            <div className="contact-detail">
              <h2>Email</h2>
              <a href="mailto:themeht23@gmail.com">info@boreywilliams.com</a>
            </div>
            <div className="contact-detail">
              <h2>Visit us</h2>
              <address>Angkor Chey Village, Snao District,<br />Phnom Penh, Cambodia</address>
            </div>
          </div>
        </div>
      </section>
      <Location />
    </main>
  );
}
