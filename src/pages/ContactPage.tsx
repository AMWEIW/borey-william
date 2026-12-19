import { useEffect, useRef, useState } from 'react';
import { Location } from '../components/Location';
import { Register } from '../components/Register';

interface ContactPageProps { onNavigate: (to: string) => void }

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (showErrorPopup && !dialog.open) {
      dialog.showModal();
    } else if (!showErrorPopup && dialog.open) {
      dialog.close();
    }
  }, [showErrorPopup]);

  return (
    <main id="main" className="contact-page">
      <Register
        appointmentMode
        onSuccess={() => onNavigate('/thank-you')}
        onError={() => setShowErrorPopup(true)}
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
              <a href="mailto:info@boreywilliams.com">info@boreywilliams.com</a>
            </div>
            <div className="contact-detail">
              <h2>Visit us</h2>
              <address>Angkor Chey Village, Snao District,<br />Phnom Penh, Cambodia</address>
            </div>
          </div>
        </div>
      </section>
      <Location />

      <dialog
        ref={dialogRef}
        className="contact-error-dialog"
        aria-labelledby="contact-error-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          setShowErrorPopup(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setShowErrorPopup(false);
          }
        }}
      >
        <div className="contact-error-dialog-inner">
          <div className="contact-error-dialog-head">
            <div>
              <p className="eyebrow">DIRECT CONTACT</p>
              <h2 id="contact-error-dialog-title">Unable to Send Your Request</h2>
            </div>
            <button
              type="button"
              className="contact-error-dialog-close"
              aria-label="Close contact details"
              onClick={() => setShowErrorPopup(false)}
            >
              ×
            </button>
          </div>

          <p className="contact-error-dialog-copy">
            We couldn&apos;t submit your form right now. Please contact our team directly using any of the options below:
          </p>

          <div className="contact-error-dialog-list">
            <div className="contact-error-dialog-item">
              <span className="contact-error-dialog-label">Company Email</span>
              <a href="mailto:info@boreywilliams.com">info@boreywilliams.com</a>
            </div>

            <div className="contact-error-dialog-item">
              <span className="contact-error-dialog-label">Phone Numbers</span>
              <div className="contact-error-dialog-phones">
                <a href="tel:+855085200909">+(855) 085 200 909</a>
                <a href="tel:+855069328202">+(855) 069 32 82 02</a>
              </div>
            </div>

            <div className="contact-error-dialog-item">
              <span className="contact-error-dialog-label">Address</span>
              <address>
                Angkor Chey Village, Snao District, Phnom Penh, Cambodia
              </address>
              <a
                className="contact-error-dialog-map"
                href="https://maps.app.goo.gl/uWLA4miQzuuFPMmW9"
                target="_blank"
                rel="noopener"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>

          <div className="contact-error-dialog-actions">
            <a className="btn" href="mailto:info@boreywilliams.com">
              Email Us Directly
            </a>
            <button
              type="button"
              className="btn is-outline"
              onClick={() => setShowErrorPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </main>
  );
}
