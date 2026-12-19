import { useMemo, useState } from 'react';
import {
  COMMUNITY_TABS,
  DELIVERED_IMAGES,
  VILLAS,
  type GalleryImage,
} from '../data/villas';
import type { LightboxItem } from './Lightbox';
import { VideoEmbed } from './VideoEmbed';

type GalleryCategoryId =
  | 'exterior'
  | 'interior'
  | 'facilities'
  | 'progress'
  | 'videos'
  | 'virtual-tours';

const GALLERY_CATEGORIES: { id: GalleryCategoryId; label: string }[] = [
  { id: 'exterior', label: 'Exterior Architecture' },
  { id: 'interior', label: 'Interior Photography' },
  { id: 'facilities', label: 'Community Facilities' },
  { id: 'progress', label: 'Delivered & Construction' },
  { id: 'videos', label: 'Project Videos' },
  { id: 'virtual-tours', label: 'Virtual Tours' },
];

interface GalleryHubProps {
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
  onNavigate: (to: string) => void;
}

export function GalleryHub({ onOpenLightbox, onNavigate }: GalleryHubProps) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategoryId>('exterior');

  const exteriorImages = useMemo<GalleryImage[]>(
    () =>
      VILLAS.flatMap((villa) =>
        (villa.tabs.find((t) => t.id === 'exterior')?.images ?? []).slice(0, 3),
      ),
    [],
  );

  const interiorImages = useMemo<GalleryImage[]>(
    () =>
      VILLAS.flatMap((villa) =>
        (villa.tabs.find((t) => t.id === 'interior')?.images ?? []).slice(0, 3),
      ),
    [],
  );

  const facilityImages = useMemo<GalleryImage[]>(() => {
    const amenities =
      COMMUNITY_TABS.find((t) => t.id === 'amenities')?.images ?? [];
    const school = COMMUNITY_TABS.find((t) => t.id === 'school')?.images ?? [];
    return [...amenities, ...school];
  }, []);

  const progressImages = useMemo<GalleryImage[]>(() => {
    const aerial = COMMUNITY_TABS.find((t) => t.id === 'aerial')?.images ?? [];
    return [...DELIVERED_IMAGES.slice(0, 6), ...aerial];
  }, []);

  const photoMap: Record<
    Exclude<GalleryCategoryId, 'videos' | 'virtual-tours'>,
    GalleryImage[]
  > = {
    exterior: exteriorImages,
    interior: interiorImages,
    facilities: facilityImages,
    progress: progressImages,
  };

  const videos = useMemo(
    () => [
      {
        id: 'community',
        title: 'Borey Williams Community Overview',
        caption:
          'Completed avenues, occupied residences, parks, and on-site international school.',
        embedUrl:
          'https://www.youtube-nocookie.com/embed/6Kh11cbUdYk?autoplay=1&rel=0&modestbranding=1&playsinline=1',
        posterSrc: '/_astro/community-streets-01.webp',
        posterWidth: 1600,
        posterHeight: 1066,
      },
      ...VILLAS.filter((v) => v.walkthrough).map((v) => ({
        id: v.id,
        title: `${v.name} Video Walkthrough`,
        caption: v.descriptor,
        embedUrl: v.walkthrough!.embedUrl,
        posterSrc: v.walkthrough!.posterSrc,
        posterWidth: v.walkthrough!.posterWidth,
        posterHeight: v.walkthrough!.posterHeight,
      })),
    ],
    [],
  );

  const activePhotos =
    activeCategory !== 'videos' && activeCategory !== 'virtual-tours'
      ? photoMap[activeCategory]
      : [];

  const lightboxItems: LightboxItem[] = activePhotos.map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  return (
    <section className="section gallery-hub" id="gallery">
      <div className="container">
        <div className="gallery-hub-head reveal">
          <div>
            <p className="eyebrow">REAL PHOTOGRAPHY &amp; FILMS</p>
            <h2 className="section-title is-left">GALLERY &amp; VIDEOS</h2>
          </div>
          <p className="gallery-hub-lede">
            Explore completed architecture, real interiors, neighborhood
            facilities, and guided video walkthroughs across Borey Williams.
          </p>
        </div>

        <div
          className="gallery-hub-tabs"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-pill${
                activeCategory === cat.id ? ' is-active' : ''
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {activeCategory === 'videos' ? (
          <div className="gallery-video-grid" role="tabpanel">
            {videos.map((video) => (
              <article className="gallery-video-card" key={video.id}>
                <VideoEmbed
                  embedUrl={video.embedUrl}
                  title={video.title}
                  posterSrc={video.posterSrc}
                  posterAlt={video.title}
                  posterWidth={video.posterWidth}
                  posterHeight={video.posterHeight}
                  playLabel={`Play ${video.title}`}
                />
                <div className="gallery-video-meta">
                  <h3>{video.title}</h3>
                  <p>{video.caption}</p>
                </div>
              </article>
            ))}
          </div>
        ) : activeCategory === 'virtual-tours' ? (
          <div className="virtual-tours-panel" role="tabpanel">
            <div className="virtual-tours-copy">
              <p className="eyebrow">360° &amp; LIVE REMOTE TOURS</p>
              <h3>Virtual Tours &amp; Live 1-on-1 Walkthroughs</h3>
              <p>
                Overseas and Phnom Penh buyers can request interactive 360° tour
                links where available or schedule a live, real-time video tour of
                finished villas, active construction sites, and community
                amenities with our team.
              </p>
              <div className="virtual-tours-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => onNavigate('/contact')}
                >
                  Schedule a Live Video Tour
                </button>
                <button
                  type="button"
                  className="btn is-outline"
                  onClick={() => setActiveCategory('videos')}
                >
                  Watch Recorded Walkthroughs
                </button>
              </div>
            </div>
            <div className="virtual-tours-preview">
              <img
                src="/_astro/community-aerial-01.webp"
                alt="Aerial view of Borey Williams Angkor Chey residential community"
                loading="lazy"
              />
            </div>
          </div>
        ) : (
          <ul className="gallery-hub-grid" role="tabpanel">
            {activePhotos.map((img, idx) => (
              <li key={`${img.src}-${idx}`}>
                <button
                  type="button"
                  className="gallery-hub-card"
                  aria-label={`Open larger: ${img.alt}`}
                  onClick={() =>
                    onOpenLightbox(img.src, img.alt, lightboxItems, idx)
                  }
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    width={img.width}
                    height={img.height}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
