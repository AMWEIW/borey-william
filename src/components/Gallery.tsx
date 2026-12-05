import { useEffect, useRef, useState } from 'react';
import type { GalleryImage, GalleryTabData } from '../data/villas';
import type { LightboxItem } from './Lightbox';

interface GalleryPanelProps {
  idPrefix: string;
  panelId: string;
  labelledBy?: string;
  ariaLabel?: string;
  hidden?: boolean;
  images?: GalleryImage[];
  placeholder?: string;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

function GalleryPanel({
  panelId,
  labelledBy,
  ariaLabel,
  hidden = false,
  images,
  placeholder,
  onOpenLightbox,
}: GalleryPanelProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track || !images?.length) return;
    const clamped = Math.max(0, Math.min(images.length - 1, index));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (slide) {
      track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!track.clientWidth) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        setActiveIndex(idx);
        thumbRefs.current[idx]?.scrollIntoView({
          block: 'nearest',
          inline: 'nearest',
        });
      });
    };
    track.addEventListener('scroll', handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (placeholder) {
    return (
      <div
        className="gallery-panel"
        role={labelledBy ? 'tabpanel' : undefined}
        id={panelId}
        aria-labelledby={labelledBy}
        aria-label={ariaLabel}
        hidden={hidden}
        tabIndex={0}
      >
        <div className="gallery-stage" style={{ aspectRatio: '3 / 2' }}>
          <ul className="gallery-track">
            <li className="gallery-slide">
              <div
                className="placeholder gallery-img"
                role="img"
                aria-label={`Photo to come: ${placeholder}`}
              >
                <span>
                  Photo to come
                  <br />
                  <code>{placeholder}</code>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  const list = images ?? [];

  return (
    <div
      className="gallery-panel"
      role={labelledBy ? 'tabpanel' : undefined}
      id={panelId}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      hidden={hidden}
      tabIndex={0}
    >
      <div className="gallery-stage" style={{ aspectRatio: '3 / 2' }}>
        <button
          className="gallery-arrow is-prev"
          type="button"
          aria-label="Previous photo"
          onClick={() => scrollToSlide(activeIndex - 1)}
        >
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <ul className="gallery-track" ref={trackRef}>
          {list.map((img, i) => (
            <li className="gallery-slide" data-index={i} key={`${img.src}-${i}`}>
              <button
                className="gallery-open"
                type="button"
                aria-label={`Open larger: ${img.alt}`}
                onClick={() =>
                  onOpenLightbox(
                    img.src,
                    img.alt,
                    list.map((item) => ({ src: item.src, alt: item.alt })),
                    i,
                  )
                }
              >
                <picture className="photo">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="auto"
                    data-image="constrained"
                    data-image-fit="cover"
                    data-image-pos="center"
                    width={img.width}
                    height={img.height}
                    className="gallery-img"
                  />
                </picture>
              </button>
            </li>
          ))}
        </ul>
        <button
          className="gallery-arrow is-next"
          type="button"
          aria-label="Next photo"
          onClick={() => scrollToSlide(activeIndex + 1)}
        >
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <ul className="gallery-thumbs">
        {list.map((img, i) => (
          <li key={`${img.thumbSrc}-${i}`}>
            <button
              ref={(el) => {
                thumbRefs.current[i] = el;
              }}
              className="gallery-thumb"
              type="button"
              aria-label={`Show photo ${i + 1} of ${list.length}`}
              aria-current={i === activeIndex ? 'true' : undefined}
              onClick={() => scrollToSlide(i)}
            >
              <picture className="photo">
                <img
                  src={img.thumbSrc}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="auto"
                  style={{ aspectRatio: '3 / 2' }}
                  data-image="constrained"
                  data-image-fit="cover"
                  data-image-pos="center"
                  width={img.thumbWidth}
                  height={img.thumbHeight}
                  className="gallery-thumb-img"
                />
              </picture>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface GalleryProps {
  id: string;
  ariaLabel: string;
  tabs?: GalleryTabData[];
  images?: GalleryImage[];
  singlePanelId?: string;
  singlePanelLabel?: string;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

export function Gallery({
  id,
  ariaLabel,
  tabs,
  images,
  singlePanelId,
  singlePanelLabel,
  onOpenLightbox,
}: GalleryProps) {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (!tabs?.length && images) {
    return (
      <div className="gallery" id={id}>
        <GalleryPanel
          idPrefix={id}
          panelId={singlePanelId || `${id}-panel`}
          ariaLabel={singlePanelLabel || ariaLabel}
          images={images}
          onOpenLightbox={onOpenLightbox}
        />
      </div>
    );
  }

  const tabList = tabs ?? [];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabList.length;
    else if (e.key === 'ArrowLeft')
      next = (idx - 1 + tabList.length) % tabList.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabList.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="gallery" id={id}>
      <div className="gallery-tabs" role="tablist" aria-label={ariaLabel}>
        {tabList.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            className="gallery-tab"
            role="tab"
            type="button"
            id={`${id}-tab-${tab.id}`}
            aria-controls={`${id}-panel-${tab.id}`}
            aria-selected={i === activeTab}
            tabIndex={i === activeTab ? 0 : -1}
            onClick={() => setActiveTab(i)}
            onKeyDown={(e) => handleTabKeyDown(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabList.map((tab, i) => (
        <GalleryPanel
          key={tab.id}
          idPrefix={id}
          panelId={`${id}-panel-${tab.id}`}
          labelledBy={`${id}-tab-${tab.id}`}
          hidden={i !== activeTab}
          images={tab.images}
          placeholder={tab.placeholder}
          onOpenLightbox={onOpenLightbox}
        />
      ))}
    </div>
  );
}
