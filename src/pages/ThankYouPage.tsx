import { useEffect } from 'react';

interface ThankYouPageProps {
  onNavigate: (to: string) => void;
}

export function ThankYouPage({ onNavigate }: ThankYouPageProps) {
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
            <h1 className="section-title">THANK YOU. CHECK YOUR INBOX.</h1>
            <p className="lede">
              We have sent your floor plans and prices. You can also download
              them here.
            </p>
          </div>
          <p className="lede small">
            Your PDFs are on their way by email.{' '}
            <span className="todo">TODO(BW): add PDFs to public/downloads/</span>
          </p>
          <div className="stack thanks-live">
            <h2 className="thanks-live-title">Want to see it live?</h2>
            <p className="small">
              <span className="btn" aria-disabled="true">
                Book a video tour
              </span>
              <br />
              <span className="todo">
                TODO(BW): booking link (company.bookingUrl in site.ts)
              </span>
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
