import { useEffect, useRef } from 'react';
import { company } from '../data/site';

interface ContactErrorDialogProps {
  open: boolean;
  isLimit?: boolean;
  onClose: () => void;
}

export function ContactErrorDialog({
  open,
  isLimit = false,
  onClose,
}: ContactErrorDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="contact-error-dialog"
      aria-labelledby="contact-error-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="contact-error-dialog-inner">
        <div className="contact-error-dialog-head">
          <div>
            <p className="eyebrow">DIRECT CONTACT</p>
            <span className="contact-error-dialog-feeling" aria-hidden="true">
              😔
            </span>
            <h2 id="contact-error-dialog-title">
              We&apos;re Sorry, Your Request Wasn&apos;t Sent
            </h2>
          </div>
          <button
            type="button"
            className="contact-error-dialog-close"
            aria-label="Close contact details"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <p className="contact-error-dialog-copy">
          {isLimit
            ? 'We’re sorry, but we couldn’t register your request because our email service has temporarily reached its limit. We know it’s disappointing when you’re ready to take the next step. Please contact our team directly and we’ll be glad to help:'
            : 'We’re sorry, but we couldn’t register your request because our email service is temporarily unavailable. We understand how important this step is, and our team is ready to help you personally. Please reach us directly using any of the options below:'}\n        </p>

        <div className="contact-error-dialog-list">
          <div className="contact-error-dialog-item">
            <span className="contact-error-dialog-label">Company Email</span>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>

          <div className="contact-error-dialog-item">
            <span className="contact-error-dialog-label">Phone Numbers</span>
            <div className="contact-error-dialog-phones">
              <a href="tel:+855085200909">{company.phones[0]}</a>
              <a href="tel:+855069328202">{company.phones[1]}</a>
            </div>
          </div>

          <div className="contact-error-dialog-item">
            <span className="contact-error-dialog-label">Address</span>
            <address>{company.address}</address>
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
          <a className="btn" href={`mailto:${company.email}`}>
            Email Us Directly
          </a>
          <button type="button" className="btn is-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
