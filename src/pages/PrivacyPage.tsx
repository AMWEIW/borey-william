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
              Last updated: <span className="todo">TODO(BW): date</span>
            </p>
          </div>
          <div className="prose stack">
            <h2>Who we are</h2>
            <p>
              Borey Williams Co., Ltd., Project 2, Angkor Chey, Kambol District,
              Phnom Penh, Cambodia.{' '}
              <span className="todo">
                TODO(BW): company registration number, data protection contact
                name and email.
              </span>
            </p>

            <h2>What we collect</h2>
            <p>
              When you register on this page we collect the details you type in:
              your name, email address, mobile or WhatsApp number, country of
              residence, and, if you choose to tell us, your budget and reason
              for buying. We also record which version of the page you saw, the
              advertising campaign that brought you here (UTM parameters and
              click identifiers from Facebook, TikTok, or Google), the page
              address, the referring site, and the time of submission.
            </p>

            <h2>Why we use it</h2>
            <p>
              To send you the floor plans, prices, and ownership guide you asked
              for, to answer your questions, and to follow up about Borey
              Williams homes by email, phone, or WhatsApp. We also use campaign
              data to understand which of our advertising works.
            </p>

            <h2>Who receives it</h2>
            <p>
              Your registration is shared with our sales partner,{' '}
              <strong>realestate.com.kh</strong>, who may contact you on our
              behalf about Borey Williams homes. It is stored by our website
              host (Netlify), our email provider (Resend), and in a Google Sheet
              operated by Borey Williams.{' '}
              <span className="todo">
                TODO(BW): confirm the partner&apos;s legal name and add any CRM
                or other processors.
              </span>
            </p>

            <h2>Cookies and advertising measurement</h2>
            <p>
              With your consent, we load Meta Pixel, Google Analytics 4, and
              TikTok Pixel to measure our advertising. Nothing loads until you
              accept the cookie banner. You can decline and the page works the
              same. To change your choice, clear this site&apos;s data in your
              browser.
            </p>

            <h2>Maps</h2>
            <p>
              The Location section shows a Google map of our community. It loads
              from Google only when you scroll it into view, and Google may set
              cookies and see your IP address when it does. Nothing on the map
              identifies you to us.
            </p>

            <h2>How long we keep it</h2>
            <p className="todo">
              TODO(BW): retention period for leads, and what happens after that.
            </p>

            <h2>Your rights</h2>
            <p>
              You can ask us at any time to see, correct, or delete the personal
              data we hold about you, or to stop contacting you. Email{' '}
              <span className="todo">TODO(BW): privacy contact email</span>.{' '}
              <span className="todo">
                TODO(BW): add the applicable law references for Cambodia and for
                buyers in Australia, New Zealand, the United States, the United
                Kingdom, and Canada.
              </span>
            </p>

            <h2>Changes</h2>
            <p>
              We will update this page if our practices change, and show the
              date above.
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
              Back to the villas
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
