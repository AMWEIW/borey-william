import { useEffect, useState } from 'react';
import { company } from '../data/site';

interface ThankYouPageProps {
  onNavigate: (to: string) => void;
}

export function ThankYouPage({ onNavigate }: ThankYouPageProps) {
  const [leadSummary] = useState<{
    villa?: string;
    project?: string;
    preferred_visit_date?: string;
    visitor_type?: string;
    visitors?: string;
  } | null>(() => {
    try {
      const raw = sessionStorage.getItem('bw.lead');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const isVisitRequest = Boolean(leadSummary?.preferred_visit_date);

  useEffect(() => {
    document.body.classList.add('page-thanks');
    try {
      const raw = sessionStorage.getItem('bw.lead');
      if (raw) {
        sessionStorage.removeItem('bw.lead');
        const parsed = JSON.parse(raw) as { villa?: string };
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
            <p className="eyebrow">CONFIRMATION</p>
            <h1 className="section-title">
              {isVisitRequest
                ? 'THANK YOU. YOUR VISIT REQUEST IS RECEIVED.'
                : 'THANK YOU. YOUR INQUIRY IS RECEIVED.'}
            </h1>
            <p className="lede">
              {isVisitRequest
                ? 'Our Phnom Penh sales team has received your preferred visit details and will contact you shortly to confirm your appointment.'
                : 'Our team has received your request and will send the floor plans, pricing details, and ownership guide shortly.'}
            </p>
          </div>

          {leadSummary && (
            <dl className="thanks-summary">
              {leadSummary.project && (
                <div>
                  <dt>Preferred Project</dt>
                  <dd>{leadSummary.project}</dd>
                </div>
              )}
              {leadSummary.villa && (
                <div>
                  <dt>Preferred House Type</dt>
                  <dd>{leadSummary.villa}</dd>
                </div>
              )}
              {leadSummary.preferred_visit_date && (
                <div>
                  <dt>Preferred Visit Date</dt>
                  <dd>{leadSummary.preferred_visit_date}</dd>
                </div>
              )}
              {leadSummary.visitors && (
                <div>
                  <dt>Number of Visitors</dt>
                  <dd>
                    {leadSummary.visitors}
                    {leadSummary.visitor_type
                      ? ` (${leadSummary.visitor_type})`
                      : ''}
                  </dd>
                </div>
              )}
            </dl>
          )}

          <div className="stack thanks-live">
            <h2 className="thanks-live-title">Need immediate assistance?</h2>
            <p className="small">
              Call us at <a href="tel:+855085200909">{company.phones[0]}</a> or
              email <a href={`mailto:${company.email}`}>{company.email}</a>.
            </p>
          </div>

          <p className="thanks-back">
            <a
              className="link"
              href="/villas"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/villas');
              }}
            >
              Return to Explore Our Homes
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
