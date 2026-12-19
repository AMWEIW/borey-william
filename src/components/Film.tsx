import { useState } from 'react';
import { VILLAS } from '../data/villas';
import { VideoEmbed } from './VideoEmbed';

interface FilmReel {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
  embedUrl: string;
  posterSrc: string;
  posterWidth: number;
  posterHeight: number;
  playLabel: string;
}

const FILM_REELS: FilmReel[] = [
  {
    id: 'community',
    tabLabel: 'Community',
    title: 'The Community Today',
    caption:
      'Finished streets, lived-in villas, parks, and the K-12 school inside the gates.',
    embedUrl:
      'https://www.youtube-nocookie.com/embed/6Kh11cbUdYk?autoplay=1&rel=0&modestbranding=1&playsinline=1',
    posterSrc: '/_astro/community-streets-01.webp',
    posterWidth: 1600,
    posterHeight: 1066,
    playLabel: 'Play the community film',
  },
  ...VILLAS.filter((villa) => Boolean(villa.walkthrough)).map((villa) => ({
    id: villa.id,
    tabLabel: villa.name.replace(' Villa', ''),
    title: `${villa.name} Walkthrough`,
    caption: villa.descriptor,
    embedUrl: villa.walkthrough!.embedUrl,
    posterSrc: villa.walkthrough!.posterSrc,
    posterWidth: villa.walkthrough!.posterWidth,
    posterHeight: villa.walkthrough!.posterHeight,
    playLabel: `Play the ${villa.name} walkthrough`,
  })),
];

interface FilmProps {
  onNavigate: (to: string) => void;
}

export function Film({ onNavigate }: FilmProps) {
  const [activeId, setActiveId] = useState<string>('community');
  const activeReel =
    FILM_REELS.find((reel) => reel.id === activeId) ?? FILM_REELS[0];

  return (
    <section className="section film" id="film">
      <div className="container">
        <div className="film-layout">
          <div className="film-info reveal">
            <p className="eyebrow">ON SITE · PHNOM PENH</p>
            <h2 className="section-title is-left">SEE IT FOR YOURSELF</h2>
            <p className="film-lede">
              No renders. No artist impressions. This is the community as it
              stands today.
            </p>

            <ul className="film-highlights">
              <li>
                <span className="film-highlight-num">01</span>
                <span>Tree-lined streets &amp; completed neighborhoods</span>
              </li>
              <li>
                <span className="film-highlight-num">02</span>
                <span>Full walkthroughs of all four villa designs</span>
              </li>
              <li>
                <span className="film-highlight-num">03</span>
                <span>Live 1-on-1 video tours available from overseas</span>
              </li>
            </ul>

            <div className="film-cta-row">
              <a
                className="btn is-outline"
                href="/register"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/register');
                }}
              >
                Book a live video tour
              </a>
            </div>
          </div>

          <div className="film-stage reveal">
            <div className="film-reels-bar">
              <span className="film-reels-label">Select film:</span>
              <div
                className="film-reels"
                role="tablist"
                aria-label="Choose a film to watch"
              >
                {FILM_REELS.map((reel) => {
                  const isActive = reel.id === activeReel.id;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`film-reel-tab${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveId(reel.id)}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        width="11"
                        height="11"
                        aria-hidden="true"
                        fill="currentColor"
                        className="film-reel-icon"
                      >
                        <path d="M4 2.5l9 5.5-9 5.5z" />
                      </svg>
                      <span>{reel.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="film-frame">
              <VideoEmbed
                key={activeReel.id}
                embedUrl={activeReel.embedUrl}
                title={activeReel.title}
                posterSrc={activeReel.posterSrc}
                posterAlt={activeReel.title}
                posterWidth={activeReel.posterWidth}
                posterHeight={activeReel.posterHeight}
                playLabel={activeReel.playLabel}
              />
            </div>

            <div className="film-caption-bar">
              <div className="film-caption-info">
                <span className="film-caption-title">{activeReel.title}</span>
                <span className="film-caption-desc">{activeReel.caption}</span>
              </div>
              <div className="film-caption-nav">
                <button
                  type="button"
                  className="film-step-btn"
                  aria-label="Previous film"
                  onClick={() => {
                    const idx = FILM_REELS.findIndex(
                      (r) => r.id === activeReel.id,
                    );
                    const prev =
                      (idx - 1 + FILM_REELS.length) % FILM_REELS.length;
                    setActiveId(FILM_REELS[prev].id);
                  }}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="film-step-btn"
                  aria-label="Next film"
                  onClick={() => {
                    const idx = FILM_REELS.findIndex(
                      (r) => r.id === activeReel.id,
                    );
                    const next = (idx + 1) % FILM_REELS.length;
                    setActiveId(FILM_REELS[next].id);
                  }}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
