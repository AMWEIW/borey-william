import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (to: string) => void;
}

const EXPLORE_LINKS = [
  { href: '#villas', label: 'The Villas' },
  { href: '#community', label: 'Community' },
  { href: '#why-cambodia', label: 'Why Cambodia' },
  { href: '#location', label: 'Location' },
  { href: '/track-record', label: 'Track Record' },
  { href: '/ownership', label: 'Ownership' },
] as const;

const INQUIRY_LINKS = [
  { href: '/register', label: 'Floor Plans & Prices' },
  { href: '#how-buying-works', label: 'How Buying Works' },
  { href: '#faq', label: 'Questions & FAQ' },
  { href: '/privacy', label: 'Privacy Policy' },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="footer on-dark">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a
              href="#top"
              className="logo"
              aria-label="Borey Williams"
              onClick={(e) => handleLinkClick(e, '#top')}
            >
              <BrandMark />
              <span className="logo-name">Borey Williams</span>
            </a>
            <p className="footer-tagline">
              Gated Villa Community · Phnom Penh, Cambodia
            </p>
            <p className="footer-address">
              Project 2, Angkor Chey, Kambol District ·{' '}
              <a
                href="https://maps.app.goo.gl/uWLA4miQzuuFPMmW9"
                target="_blank"
                rel="noopener"
                className="footer-map-link"
              >
                Google Maps ↗
              </a>
            </p>
          </div>

          <nav className="footer-col" aria-label="Explore sections">
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-list is-two-col">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Inquiries and legal">
            <h2 className="footer-heading">Inquiries &amp; Legal</h2>
            <ul className="footer-list">
              {INQUIRY_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="fine footer-disclaimer">
            All photographs show completed Borey Williams homes and facilities.
            Prices in USD as of June 2026, excluding VAT, subject to change.
            Foreign ownership is via a registered trust under Cambodia&apos;s
            2019 Trust Law. General information only, not legal, tax, or
            financial advice.
          </p>
          <p className="fine footer-copy">
            © 2026 Borey Williams Co., Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
