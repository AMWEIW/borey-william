import { company } from '../data/site';

interface PrivacyPageProps {
  onNavigate: (to: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <main id="main">
      <section className="section">
        <div className="container is-narrow stack is-loose privacy">
          <div className="stack">
            <h1 className="section-title">PRIVACY POLICY</h1>
            <p className="small" style={{ textAlign: 'center' }}>
              Last updated: June 2026
            </p>
          </div>
          <div className="prose stack">
            <h2>Who we are</h2>
            <p>
              {company.legalName}, {company.address}. For privacy questions or
              data requests, contact{' '}
              <a href={`mailto:${company.email}`}>{company.email}</a>.
            </p>

            <h2>What we collect</h2>
            <p>
              When you register or schedule a visit on this website, we collect
              the details you enter: your name, email address, phone or WhatsApp
              number, country of residence, preferred project and house type,
              visit date, visitor details, and any message you include. We also
              record technical attribution parameters (such as UTM tags, page
              URL, referring site, and submission timestamp) to improve our
              communications.
            </p>

            <h2>Why we use it</h2>
            <p>
              To respond to your inquiry, arrange property visits or live video
              walkthroughs, send floor plans, pricing sheets, and ownership
              guides, and provide after-sales or sales consultation support.
            </p>

            <h2>How your inquiry is handled</h2>
            <p>
              Your submission is routed directly to the Borey Williams sales and
              customer support team for follow-up by email, phone, or WhatsApp.
            </p>

            <h2>Maps</h2>
            <p>
              The Location section embeds Google Maps to show community
              locations and nearby destinations. Google may receive standard
              connection metadata when loading embedded map tiles.
            </p>

            <h2>Your rights</h2>
            <p>
              You may ask us at any time to review, update, or delete the
              contact information you submitted, or ask us to stop contacting
              you, by emailing{' '}
              <a href={`mailto:${company.email}`}>{company.email}</a>.
            </p>

            <h2>Changes</h2>
            <p>
              We will update this page if our privacy practices change and
              reflect the updated date above.
            </p>
          </div>
          <p style={{ textAlign: 'center' }}>
            <a
              className="link"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Back to Home
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
