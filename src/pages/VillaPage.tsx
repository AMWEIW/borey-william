import { FloorPlanViewer } from '../components/FloorPlanViewer';
import { Gallery } from '../components/Gallery';
import type { LightboxItem } from '../components/Lightbox';
import { PropertyPlaceholder } from '../components/PropertyPlaceholder';
import { VideoEmbed } from '../components/VideoEmbed';
import { PROJECTS } from '../data/projects';
import { VILLAS } from '../data/villas';
import { setInterest, setVillaInterest } from '../utils/attribution';

interface VillaPageProps {
  villaId: string;
  onNavigate: (to: string) => void;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

export function VillaPage({
  villaId,
  onNavigate,
  onOpenLightbox,
}: VillaPageProps) {
  const villa = VILLAS.find((item) => item.id === villaId) ?? VILLAS[0];
  const photos = villa.tabs.filter((tab) => tab.images?.length);
  const projectNames = villa.projects
    .map((pid) => PROJECTS.find((p) => p.id === pid)?.name)
    .filter(Boolean)
    .join(' · ');

  const handleScheduleVisit = () => {
    setVillaInterest(villa.id);
    if (villa.projects[0]) {
      const projName =
        PROJECTS.find((p) => p.id === villa.projects[0])?.name ?? '';
      try {
        if (projName) sessionStorage.setItem('bw.project', projName);
      } catch {
        // Ignore storage error
      }
    }
    setInterest('schedule-visit');
    onNavigate('/contact');
  };

  return (
    <main id="main" className="villa-page">
      <section className="villa-page-hero">
        {villa.cardImage ? (
          <img
            src={villa.cardImage.src}
            alt={villa.cardImage.alt}
            fetchPriority="high"
          />
        ) : (
          <img
            src="/_astro/community-street-banner.webp"
            alt={`${villa.name} neighborhood setting at Borey Williams`}
            fetchPriority="high"
          />
        )}
        <div className="villa-page-hero-copy container">
          <a
            href="/villas"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/villas');
            }}
          >
            ← Back to Explore Our Homes
          </a>
          <p className="eyebrow">
            {villa.category.toUpperCase()} · {projectNames || 'BOREY WILLIAMS'}
          </p>
          <h1>{villa.name}</h1>
        </div>
      </section>

      <section className="section villa-page-overview">
        <div className="container villa-page-intro">
          <div className="villa-overview-copy">
            <h2>Specifications</h2>
            <div className="villa-overview-actions">
              <button
                type="button"
                className="btn"
                onClick={handleScheduleVisit}
              >
                Schedule a Visit
              </button>
              <a
                className="btn is-outline"
                href="#floor-plans"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('floor-plans')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Floor Plans ↓
              </a>
            </div>
          </div>

          <dl className="villa-page-specs">
            <div className="villa-page-price">
              <dt>Starting Price</dt>
              <dd>{villa.price}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd className="is-text">{villa.availability}</dd>
            </div>
            <div>
              <dt>Land Dimensions</dt>
              <dd>
                {villa.lotSize}{' '}
                <span className="spec-sub">({villa.lotDimensions})</span>
              </dd>
            </div>
            <div>
              <dt>Building Dimensions</dt>
              <dd>
                {villa.builtArea}{' '}
                <span className="spec-sub">({villa.buildingDimensions})</span>
              </dd>
            </div>
            <div>
              <dt>Number of Floors</dt>
              <dd className="is-text">{villa.floors}</dd>
            </div>
            <div>
              <dt>Bedrooms &amp; Bathrooms</dt>
              <dd>
                {villa.bedrooms} Beds · {villa.bathrooms} Baths
              </dd>
            </div>
            <div className="is-full-span">
              <dt>Parking Information</dt>
              <dd className="is-text">{villa.parking}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section villa-rooms-section">
        <div className="container">
          <div className="villa-rooms-head">
            <h2 className="section-title is-left">Gallery</h2>
          </div>

          <ul className="room-highlights-grid">
            {villa.roomHighlights.map((item) => (
              <li className="room-highlight-card" key={item.room}>
                <span className="room-highlight-label">{item.room}</span>
              </li>
            ))}
          </ul>

          {photos.length > 0 ? (
            photos.map((tab) => (
              <div className="villa-page-gallery" key={tab.id}>
                <h3>{tab.label}</h3>
                <Gallery
                  id={`${villa.id}-${tab.id}`}
                  ariaLabel={`${villa.name} ${tab.label}`}
                  images={tab.images}
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
            ))
          ) : (
            <div className="villa-pending-media">
              <PropertyPlaceholder villa={villa} />
              <div className="villa-pending-copy">
                <h3>Photos available on request</h3>
                <button
                  type="button"
                  className="btn"
                  onClick={handleScheduleVisit}
                >
                  Request photos
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section is-mist">
        <div className="container">
          <FloorPlanViewer villa={villa} onNavigate={onNavigate} />

          <div className="villa-media-grid">
            <div className="villa-walkthrough-box">
              <p className="eyebrow">VIDEO WALKTHROUGH</p>
              <h3>Step Inside {villa.name}</h3>
              {villa.walkthrough ? (
                <VideoEmbed
                  embedUrl={villa.walkthrough.embedUrl}
                  title={villa.walkthrough.title}
                  posterSrc={villa.walkthrough.posterSrc}
                  posterAlt={villa.walkthrough.title}
                  posterWidth={villa.walkthrough.posterWidth}
                  posterHeight={villa.walkthrough.posterHeight}
                  playLabel={`Play the ${villa.name} walkthrough`}
                />
              ) : (
                <div className="villa-video-placeholder">
                  <p>
                    Recorded walkthrough pending for {villa.name}. Schedule a
                    live 1-on-1 video tour with our sales team on site in Phnom
                    Penh.
                  </p>
                  <button
                    type="button"
                    className="btn is-outline"
                    onClick={handleScheduleVisit}
                  >
                    Book a Live Video Walkthrough
                  </button>
                </div>
              )}
            </div>

            <div className="villa-vr-box">
              <p className="eyebrow">VIRTUAL REALITY &amp; REMOTE VIEWING</p>
              <h3>VR Tour: {villa.vrTour.status}</h3>
              <p>{villa.vrTour.note}</p>
              <ul className="villa-vr-points">
                <li>Live guided tour via WhatsApp, Zoom, or FaceTime</li>
                <li>Walk completed homes and available neighborhood plots</li>
                <li>Review room dimensions and customization possibilities</li>
              </ul>
              <button
                type="button"
                className="btn"
                onClick={handleScheduleVisit}
              >
                Schedule a Visit or Live Tour
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section villa-related">
        <div className="container">
          <h2 className="section-title">Explore More Homes</h2>
          <div className="villa-related-grid">
            {VILLAS.filter((item) => item.id !== villa.id)
              .slice(0, 6)
              .map((item) => (
                <a
                  href={`/villas/${item.id}`}
                  key={item.id}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/villas/${item.id}`);
                  }}
                >
                  {item.cardImage ? (
                    <img
                      src={item.cardImage.src}
                      alt={item.cardImage.alt}
                      loading="lazy"
                    />
                  ) : (
                    <PropertyPlaceholder villa={item} compact />
                  )}
                  <span>
                    {item.name} · {item.category} →
                  </span>
                </a>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
