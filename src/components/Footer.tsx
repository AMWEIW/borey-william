import { company } from '../data/site';

interface FooterProps {
  onNavigate: (to: string) => void;
}

const EXPLORE_LINKS = [
  { href: '/about', label: 'About Borey Williams' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/villas', label: 'Explore Our Homes' },
  { href: '/custom-home', label: 'Custom Home Service' },
  { href: '/lifestyle', label: 'Facilities & Lifestyle' },
  { href: '/location', label: 'Location & Map' },
  { href: '/track-record', label: 'Track Record' },
  { href: '/ownership', label: 'Foreign Ownership' },
] as const;

const INQUIRY_LINKS = [
  { href: '/contact', label: 'Schedule a Visit' },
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
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a
              href="#top"
              className="logo"
              aria-label="Borey Williams"
              onClick={(e) => handleLinkClick(e, '#top')}
            >
              <img className="footer-logo" src="/image-transparent.png" alt="" />
            </a>
            <p className="footer-tagline">
              American-Style Gated Communities · Phnom Penh, Cambodia
            </p>
            <p className="footer-address">
              {company.address} ·{' '}
              <a
                href="https://maps.app.goo.gl/uWLA4miQzuuFPMmW9"
                target="_blank"
                rel="noopener"
                className="footer-map-link"
              >
                Google Maps ↗
              </a>
            </p>
            <p className="footer-address">
              <a href="tel:+855085200909">{company.phones[0]}</a> ·{' '}
              <a href="tel:+855069328202">{company.phones[1]}</a> ·{' '}
              <a href={`mailto:${company.email}`}>{company.email}</a>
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
            Photographs depict completed Borey Williams residences and
            community facilities. Where model-specific photography or pricing is
            pending, please contact our sales team for current details. Foreign
            ownership is structured via a registered trust under Cambodia&apos;s
            2019 Trust Law. General information only, not legal, tax, or
            financial advice.
          </p>
          <p className="fine footer-copy">
            © 2026 {company.legalName} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
