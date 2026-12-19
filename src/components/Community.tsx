import { useState } from 'react';
import { PROJECTS, type ProjectId } from '../data/projects';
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
    'A master-planned neighborhood surrounded by open green land on the west side of Phnom Penh.',
  school:
    'Paññāsāstra International School, Borey Williams Branch — K-12 education steps from home.',
  amenities:
    'Resident clubhouse, swimming pool, tennis court, manicured parks, and 24/7 gated entry.',
};

export function Community({ onOpenLightbox }: CommunityProps) {
  const [selectedProjectId, setSelectedProjectId] =
    useState<ProjectId>('angkor-chey');
  const [activeTabId, setActiveTabId] = useState<string>(
    COMMUNITY_TABS[0]?.id ?? 'streets',
  );
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];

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
          <h2 className="section-title is-left">Amenities</h2>

          <div
            className="community-project-tabs"
            role="tablist"
            aria-label="Select project facilities"
          >
            {PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={proj.id === selectedProject.id}
                className={`filter-pill${
                  proj.id === selectedProject.id ? ' is-active' : ''
                }`}
                onClick={() => setSelectedProjectId(proj.id)}
              >
                {proj.shortName}
              </button>
            ))}
          </div>

          <ul className="project-facilities-grid" role="tabpanel">
            {selectedProject.facilities.map((facility) => (
              <li className="facility-card" key={facility.id}>
                <span className="facility-card-cat">{facility.category}</span>
                <strong className="facility-card-name">{facility.name}</strong>
                <p className="facility-card-desc">{facility.description}</p>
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
