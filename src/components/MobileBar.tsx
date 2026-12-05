import { useEffect, useState } from 'react';

interface MobileBarProps {
  onNavigate: (to: string) => void;
}

export function MobileBar({ onNavigate }: MobileBarProps) {
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    document.body.classList.add('has-mobile-bar');

    const heroEl = document.getElementById('hero');
    if (!heroEl) return () => document.body.classList.remove('has-mobile-bar');

    const observer = new IntersectionObserver(
      (entries) => {
        setIsHidden(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 },
    );

    observer.observe(heroEl);

    return () => {
      observer.disconnect();
      document.body.classList.remove('has-mobile-bar');
    };
  }, []);

  return (
    <div
      className={`mobile-bar${isHidden ? ' is-hidden' : ''}`}
      id="mobile-bar"
    >
      <a
        className="btn is-block"
        href="/register"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/register');
        }}
      >
        Get floor plans and prices
      </a>
    </div>
  );
}
