import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/site';

interface NavbarProps {
  onNavigate: (to: string) => void;
  currentPath: string;
}

export function Navbar({ onNavigate, currentPath }: NavbarProps) {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsOpen(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setIsOpen(false);
    onNavigate(href);
  };

  const isActive = (href: string) => {
    if (href === '#top') return currentPath === '/';
    if (href === '/villas') {
      return (
        currentPath === '/villas' ||
        currentPath.startsWith('/villas/') ||
        currentPath === '/custom-home'
      );
    }
    return currentPath === href;
  };

  return (
    <>
      <header className="nav" id="top">
        <div className="nav-inner container">
          <a
            className="nav-logo"
            href="#top"
            aria-label="Borey Williams"
            onClick={(e) => handleLinkClick(e, '#top')}
          >
            <span className="nav-wordmark">
              <span className="nav-wordmark-name">BOREY WILLIAMS</span>
            </span>
          </a>
          <nav className="nav-links" aria-label="Main">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive(item.href) ? 'is-active' : undefined}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            className="btn nav-cta"
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
          >
            Schedule a Visit
          </a>
          <button
            className="nav-menu-btn"
            type="button"
            aria-label="Menu"
            onClick={() => setIsOpen(true)}
          >
            <span className="nav-burger" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        className="nav-drawer on-dark"
        id="nav-drawer"
        aria-label="Menu"
        onClose={() => setIsOpen(false)}
      >
        <div className="nav-drawer-inner">
          <button
            className="nav-drawer-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <nav aria-label="Main, mobile">
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive(item.href) ? 'is-active' : undefined}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="btn"
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                >
                  Schedule a Visit
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
