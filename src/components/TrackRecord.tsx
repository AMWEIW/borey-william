import { useEffect, useRef, useState } from 'react';
import { TRACK_RINGS } from '../data/site';
import { DELIVERED_IMAGES } from '../data/villas';
import { Gallery } from './Gallery';
import type { LightboxItem } from './Lightbox';

interface TrackRecordProps {
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
  onNavigate?: (to: string) => void;
}

const CIRCUMFERENCE = 2 * Math.PI * 54;

const DELIVERY_PILLARS = [
  {
    num: '01',
    title: 'Streets & utilities already live',
    body: 'Finished, planted, and lit avenues inside a 24/7 gated perimeter—not an empty master-plan lot.',
  },
  {
    num: '02',
    title: 'K-12 international school operating',
    body: 'Paññāsāstra International School (Borey Williams Branch) is built and open inside the gates.',
  },
  {
    num: '03',
    title: 'Payments tied to build milestones',
    body: '30% at signing, then 20% at pilings, 20% at roof, 20% at tile work, and 10% at handover.',
  },
  {
    num: '04',
    title: 'Live video walk-throughs on demand',
    body: 'Tour finished villas, occupied streets, and active builds with our team live from anywhere.',
  },
] as const;

const ONSITE_PROOF_CARDS = [
  {
    tag: 'From Above',
    title: 'Master-Planned Scale',
    caption:
      'Completed villa blocks and green corridors on the west side of Phnom Penh.',
    src: '/_astro/community-aerial-01.webp',
    alt: 'The Borey Williams community from the air, surrounded by green fields on the west side of Phnom Penh',
  },
  {
    tag: 'Neighborhoods',
    title: 'Occupied Streets',
    caption:
      'Private yards, driveways, and landscaped streets already lived in by homeowners.',
    src: '/_astro/community-aerial-02.webp',
    alt: 'Looking straight down on the streets and homes of the Borey Williams community',
  },
  {
    tag: 'Daily Life',
    title: 'Finished Community Spaces',
    caption:
      'Shaded terraces, manicured gardens, and walkable streets across the development.',
    src: '/_astro/community-streets-02.webp',
    alt: 'Homes, gardens, and a shaded terrace inside the Borey Williams community, seen from above',
  },
  {
    tag: 'Education',
    title: 'On-Site K-12 Campus',
    caption:
      'Paññāsāstra International School operating daily for resident families.',
    src: '/_astro/community-school-01.webp',
    alt: 'Students at morning assembly outside the school building at Paññāsāstra International School, Borey Williams Branch',
  },
] as const;

export function TrackRecord({ onOpenLightbox, onNavigate }: TrackRecordProps) {
  const ringsRef = useRef<HTMLUListElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    TRACK_RINGS.map((r) => r.value),
  );

  useEffect(() => {
    const el = ringsRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const triggerAnimation = () => {
      setHasAnimated(true);
      if (reducedMotion) {
        setCounts(TRACK_RINGS.map((r) => r.value));
        return;
      }

      const start = performance.now();
      const duration = 1400;
      let rafId = 0;

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 3;
        setCounts(TRACK_RINGS.map((r) => Math.round(r.value * eased)));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setCounts(TRACK_RINGS.map((r) => r.value));
        }
      };

      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    };

    if (reducedMotion || !('IntersectionObserver' in window)) {
      return triggerAnimation();
    }

    let cleanupAnim: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          cleanupAnim = triggerAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cleanupAnim?.();
    };
  }, []);

  return (
    <>
      <section className="section track" id="track-record">
        <div className="container">
          <div className="track-hero">
            <div className="track-hero-copy reveal">
              <p className="eyebrow">VERIFIED DELIVERY · PHNOM PENH</p>
              <h1 className="section-title is-left">BUILT, NOT PROMISED</h1>
              <p className="track-lede">
                The biggest risk in buying abroad is a developer who does not
                deliver. Judge us on what is already standing: eight years on
                the ground, 640 homes sold, and 521 completed and handed over.
              </p>
              {onNavigate && (
                <div className="track-hero-actions">
                  <a
                    className="btn"
                    href="/register"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/register');
                    }}
                  >
                    Book a live video walk
                  </a>
                  <a
                    className="btn is-outline"
                    href="#villas"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#villas');
                    }}
                  >
                    Explore the 4 villas
                  </a>
                </div>
              )}
            </div>

            <div className="track-metrics-panel reveal">
              <ul className="rings" ref={ringsRef}>
                {TRACK_RINGS.map((ring, idx) => {
                  const targetOffset =
                    CIRCUMFERENCE * (1 - Math.min(1, ring.value / ring.max));
                  const offset = hasAnimated ? targetOffset : CIRCUMFERENCE;

                  return (
                    <li className="ring" key={ring.label}>
                      <svg
                        viewBox="0 0 128 128"
                        width="128"
                        height="128"
                        aria-hidden="true"
                      >
                        <circle
                          cx="64"
                          cy="64"
                          r="54"
                          fill="none"
                          stroke="currentColor"
                          strokeOpacity="0.18"
                          strokeWidth="2"
                        />
                        <circle
                          className="ring-arc"
                          cx="64"
                          cy="64"
                          r="54"
                          fill="none"
                          stroke="var(--color-accent-strong)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeDasharray={CIRCUMFERENCE}
                          strokeDashoffset={offset}
                          transform="rotate(-90 64 64)"
                        />
                      </svg>
                      <span className="ring-text">
                        <span className="numeral ring-num">{counts[idx]}</span>
                        <span className="ring-label">{ring.label}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="fine track-metrics-note">
                521 of 640 sold homes already handed over — remaining residences
                are in active milestone construction.
              </p>
            </div>
          </div>

          <div className="track-grid">
            <div className="track-carousel reveal">
              <div className="track-subhead">
                <p className="eyebrow">COMPLETED RESIDENCES</p>
                <h2 className="track-subtitle">Delivered Homes Gallery</h2>
              </div>
              <Gallery
                id="delivered-gallery"
                ariaLabel="Delivered homes"
                singlePanelId="delivered-gallery-panel-delivered"
                singlePanelLabel="Delivered homes"
                images={DELIVERED_IMAGES}
                onOpenLightbox={onOpenLightbox}
              />
            </div>

            <div className="track-pillars-wrap reveal">
              <div className="track-subhead">
                <p className="eyebrow">HOW WE DELIVER</p>
                <h2 className="track-subtitle">Standing Proof On Site</h2>
              </div>
              <ul className="track-pillars">
                {DELIVERY_PILLARS.map((item) => (
                  <li className="track-pillar" key={item.num}>
                    <span className="track-pillar-num" aria-hidden="true">
                      {item.num}
                    </span>
                    <div className="track-pillar-text">
                      <h3 className="track-pillar-title">{item.title}</h3>
                      <p className="track-pillar-body">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section is-mist track-proof-band">
        <div className="container">
          <div className="track-proof-head reveal">
            <p className="eyebrow">GROUND VERIFICATION</p>
            <h2 className="section-title">A FINISHED NEIGHBORHOOD TODAY</h2>
            <p className="lede track-proof-lede">
              Every photograph below shows completed homes, streets, and
              facilities in Kambol District—click any image to inspect full
              resolution.
            </p>
          </div>

          <div className="track-proof-grid reveal">
            {ONSITE_PROOF_CARDS.map((card, idx) => (
              <button
                key={card.title}
                type="button"
                className="track-proof-card"
                aria-label={`Open larger: ${card.alt}`}
                onClick={() =>
                  onOpenLightbox(
                    card.src,
                    card.alt,
                    ONSITE_PROOF_CARDS.map((c) => ({ src: c.src, alt: c.alt })),
                    idx,
                  )
                }
              >
                <div className="track-proof-media">
                  <img
                    src={card.src}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="track-proof-tag">{card.tag}</span>
                </div>
                <div className="track-proof-body">
                  <h3 className="track-proof-title">{card.title}</h3>
                  <p className="track-proof-caption">{card.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
