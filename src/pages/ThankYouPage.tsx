import { useEffect, useState } from 'react';
import { company } from '../data/site';

interface ThankYouPageProps {
  onNavigate: (to: string) => void;
}

export function ThankYouPage({ onNavigate }: ThankYouPageProps) {
  const [isVisitRequest] = useState(() => {
    try {
      const raw = sessionStorage.getItem('bw.lead');
      return raw ? Boolean((JSON.parse(raw) as { preferred_visit_date?: string }).preferred_visit_date) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.add('page-thanks');
    try {
      const raw = sessionStorage.getItem('bw.lead');
      if (raw) {
        sessionStorage.removeItem('bw.lead');
        const parsed = JSON.parse(raw) as { villa?: string; preferred_visit_date?: string };
        window.dispatchEvent(
          new CustomEvent('bw:lead', { detail: { villa: parsed.villa || '' } }),
        );
      }
    } catch {
      // Ignore storage errors
    }
    return () => {
      document.body.classList.remove('page-thanks');
    };
  }, []);

  return (
    <main id="main">
      <section className="section thanks">
        <div className="container is-narrow stack is-loose">
          <div className="stack">
            <h1 className="section-title">{isVisitRequest ? 'THANK YOU. WE HAVE YOUR VISIT REQUEST.' : 'THANK YOU. CHECK YOUR INBOX.'}</h1>
            <p className="lede">
              {isVisitRequest ? 'Our team has received your preferred visit date and will contact you to confirm the arrangements.' : 'We have sent your floor plans and prices. You can also download them here.'}
            </p>
          </div>
          {!isVisitRequest && <p className="lede small">
            Your PDFs are on their way by email.{' '}
            <span className="todo">TODO(BW): add PDFs to public/downloads/</span>
          </p>}
          <div className="stack thanks-live">
            <h2 className="thanks-live-title">Want to see it live?</h2>
            <p className="small">
              {company.bookingUrl.startsWith('/') || company.bookingUrl.startsWith('#') ? (
                <a
                  className="btn"
                  href={company.bookingUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(company.bookingUrl);
                  }}
                >
                  Book a video tour
                </a>
              ) : (
                <a
                  className="btn"
                  href={company.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a video tour
                </a>
              )}
            </p>
          </div>
          <p className="thanks-back">
            <a
              className="link"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Back to the villas
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
