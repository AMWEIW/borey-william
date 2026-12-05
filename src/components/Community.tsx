import { useState } from 'react';
import { COMMUNITY_TABS } from '../data/villas';
import type { LightboxItem } from './Lightbox';

interface CommunityProps {
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

const TAB_DESCRIPTIONS: Record<string, string> = {
  streets:
    'Wide, planted avenues with finished lighting, landscaping, and lived-in villas.',
  aerial:
    'A completed master-planned neighborhood surrounded by open green land on the west side of Phnom Penh.',
  school:
    'Paññāsāstra International School, Borey Williams Branch — K-12 education steps from home.',
  amenities:
    'Resident clubhouse, swimming pool, tennis court, manicured parks, and 24/7 gated entry.',
};

const AMENITIES = [
  {
    id: 'school',
    label: 'K-12 international school on site',
    note: 'Paññāsāstra International School, Borey Williams Branch',
    wide: true,
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 20l18-9 18 9-18 9z" />
        <path d="M13 24v9c0 2.5 5 5 11 5s11-2.5 11-5v-9" />
        <path d="M42 20v10" />
        <circle cx="42" cy="32" r="1.5" />
      </svg>
    ),
  },
  {
    id: 'pool',
    label: 'Swimming pool',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 32c3 0 3 2 6 2s3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 4 2" />
        <path d="M4 39c3 0 3 2 6 2s3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 4 2" />
        <path d="M16 30V12a4 4 0 0 1 8 0" />
        <path d="M28 30V12a4 4 0 0 1 8 0" />
        <path d="M16 18h12M16 24h12" />
      </svg>
    ),
  },
  {
    id: 'tennis',
    label: 'Tennis courts',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <ellipse cx="20" cy="18" rx="11" ry="13" />
        <path d="M12 27l-7 12" />
        <path d="M10 14c6 2 14 2 20 0M10 22c6 2 14 2 20 0M20 5v26" />
        <circle cx="37" cy="36" r="5" />
        <path d="M33 33c2 2 6 2 8 6M41 33c-2 2-6 2-8 6" />
      </svg>
    ),
  },
  {
    id: 'parks',
    label: 'Parks & green space',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 40V28" />
        <path d="M18 28c-6 0-10-4-10-9 0-4 3-7 6-7 0-4 2-7 4-7s4 3 4 7c3 0 6 3 6 7 0 5-4 9-10 9z" />
        <path d="M34 40V31" />
        <path d="M34 31l-5-8 5-8 5 8z" />
        <path d="M6 40h36" />
      </svg>
    ),
  },
  {
    id: 'gated',
    label: '24/7 gated community',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 40V16M40 40V16" />
        <path d="M8 16c0-6 32-6 32 0" />
        <path d="M14 40V20M20 40V19M28 40V19M34 40V20" />
        <path d="M8 26h32" />
        <path d="M4 40h40" />
      </svg>
    ),
  },
];

export function Community({ onOpenLightbox }: CommunityProps) {
  const [activeTabId, setActiveTabId] = useState<string>(
    COMMUNITY_TABS[0]?.id ?? 'streets',
  );
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);

  const activeTab =
    COMMUNITY_TABS.find((t) => t.id === activeTabId) ?? COMMUNITY_TABS[0];
  const images = activeTab?.images ?? [];
  const total = images.length;
  const safeIndex = total > 0 ? activeImgIndex % total : 0;
  const activeImage = images[safeIndex];

  const handleSelectTab = (tabId: string) => {
    setActiveTabId(tabId);
    setActiveImgIndex(0);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveImgIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveImgIndex((prev) => (prev + 1) % total);
  };

  const handleViewerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const lightboxItems: LightboxItem[] = images.map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  return (
    <section className="section is-mist is-flush community" id="community">
      <div className="split">
        <div className="split-media community-split-media">
          <picture className="photo">
            <img
              src="/_astro/community-street-banner.webp"
              alt="A finished, tree-lined street in the Borey Williams community"
              loading="lazy"
              decoding="async"
              fetchPriority="auto"
              data-image="full-width"
              data-image-fit="cover"
              data-image-pos="center"
              width={2000}
              height={1076}
            />
          </picture>
        </div>

        <div className="split-body reveal">
          <p className="eyebrow">LIFE INSIDE THE GATES</p>
          <h2 className="section-title is-left">THE COMMUNITY</h2>
          <p className="community-lede">
            A home is only as good as the street it sits on. Ours are finished,
            planted, lit, and lived in. Your neighbors are already here.
          </p>

          <ul className="amenities">
            {AMENITIES.map((item) => (
              <li
                key={item.id}
                className={`amenity${item.wide ? ' is-wide' : ''}`}
              >
                <span className="amenity-icon">{item.icon}</span>
                <span className="amenity-label">
                  {item.label}
                  {item.note && (
                    <span className="amenity-note">{item.note}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container community-showcase reveal">
        <div className="community-showcase-head">
          <p className="eyebrow">COMMUNITY GALLERY · SELECT A CATEGORY</p>
          <div
            className="community-tabs"
            role="tablist"
            aria-label="Community photos"
          >
            {COMMUNITY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === activeTab.id}
                className={`community-tab${
                  tab.id === activeTab.id ? ' is-active' : ''
                }`}
                onClick={() => handleSelectTab(tab.id)}
              >
                <span className="community-tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
          <p className="community-tab-desc">
            {TAB_DESCRIPTIONS[activeTab.id] ?? ''}
          </p>
        </div>

        {activeImage && (
          <div
            className="community-viewer"
            role="tabpanel"
            aria-label={`${activeTab.label} gallery`}
            tabIndex={0}
            onKeyDown={handleViewerKeyDown}
          >
            <div className="community-stage">
              <button
                type="button"
                className="community-stage-open"
                aria-label={`Open larger: ${activeImage.alt}`}
                onClick={() =>
                  onOpenLightbox(
                    activeImage.src,
                    activeImage.alt,
                    lightboxItems,
                    safeIndex,
                  )
                }
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  loading="lazy"
                  decoding="async"
                  width={activeImage.width}
                  height={activeImage.height}
                />
              </button>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-arrow is-prev"
                    aria-label="Previous photo"
                    onClick={handlePrev}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="gallery-arrow is-next"
                    aria-label="Next photo"
                    onClick={handleNext}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              <div className="community-stage-bar">
                <span className="community-stage-counter">
                  {safeIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  className="community-stage-expand"
                  onClick={() =>
                    onOpenLightbox(
                      activeImage.src,
                      activeImage.alt,
                      lightboxItems,
                      safeIndex,
                    )
                  }
                >
                  Expand ⤢
                </button>
              </div>
            </div>

            <div className="community-sidebar">
              <div className="community-sidebar-meta">
                <span className="community-sidebar-cat">{activeTab.label}</span>
                <p className="community-sidebar-caption">{activeImage.alt}</p>
              </div>

              <ul
                className="community-thumb-grid"
                aria-label={`${activeTab.label} thumbnails`}
              >
                {images.map((img, idx) => (
                  <li key={img.src}>
                    <button
                      type="button"
                      className={`community-thumb-btn${
                        idx === safeIndex ? ' is-active' : ''
                      }`}
                      aria-label={`Preview photo ${idx + 1} of ${total}`}
                      aria-current={idx === safeIndex ? 'true' : undefined}
                      onClick={() => setActiveImgIndex(idx)}
                    >
                      <img
                        src={img.thumbSrc}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        width={img.thumbWidth}
                        height={img.thumbHeight}
                      />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="community-sidebar-controls">
                <button
                  type="button"
                  className="btn is-outline community-nav-btn"
                  disabled={total <= 1}
                  onClick={handlePrev}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="btn is-outline community-nav-btn"
                  disabled={total <= 1}
                  onClick={handleNext}
                >
                  Next →
                </button>
                <span className="community-key-hint">
                  Or use ← / → keys
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
