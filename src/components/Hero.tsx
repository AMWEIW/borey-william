import { useEffect, useMemo } from 'react';
import { HERO_VARIANTS } from '../data/villas';
import { captureAttribution, resolveVariant } from '../utils/attribution';

interface HeroProps {
  onNavigate: (to: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const variantKey = useMemo(
    () => resolveVariant(window.location.search, 'a'),
    [],
  );
  const variant = HERO_VARIANTS[variantKey];

  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <section
      className="hero on-dark"
      id="hero"
      data-default-variant="a"
      data-has-video="false"
    >
      <div className="hero-media">
        <div className="hero-poster" data-variant={variantKey}>
          <picture className="photo">
            <img
              src={variant.posterSrc}
              alt={variant.posterAlt}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              data-image="full-width"
              data-image-fit="cover"
              data-image-pos="center"
              width={variant.width}
              height={variant.height}
              className="hero-img"
            />
          </picture>
        </div>
        <div className="hero-shade" aria-hidden="true" />
      </div>
      <div className="hero-content container">
        <h1 className="hero-headline">FIND YOUR PLACE.<br /><em>BUILD YOUR FUTURE.</em></h1>
        <p className="hero-subline">Discover thoughtfully designed homes and a community where life begins.</p>
        <div className="hero-actions">
          <a
            className="btn"
            href="/villas"
            data-cta="hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/villas');
            }}
          >
            Explore our villas
          </a>
          <a className="btn is-outline-light" href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }}>
            Schedule a visit
          </a>
        </div>
      </div>
    </section>
  );
}
