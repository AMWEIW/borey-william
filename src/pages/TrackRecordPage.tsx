import type { LightboxItem } from '../components/Lightbox';
import { TrackRecord } from '../components/TrackRecord';

interface TrackRecordPageProps {
  onNavigate: (to: string) => void;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
}

export function TrackRecordPage({
  onNavigate,
  onOpenLightbox,
}: TrackRecordPageProps) {
  return (
    <main id="main">
      <TrackRecord onOpenLightbox={onOpenLightbox} onNavigate={onNavigate} />
      <section className="section track-cta-band">
        <div className="container is-narrow stack reveal track-cta-inner">
          <p className="eyebrow">TAKE THE NEXT STEP</p>
          <h2 className="section-title">SEE IT IN PERSON OR ON VIDEO</h2>
          <p className="lede">
            Walk our finished streets with us on a live video tour, or request
            floor plans and prices for any of the four villa designs.
          </p>
          <div className="track-cta-actions">
            <a
              className="btn"
              href="/register"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/register');
              }}
            >
              Get floor plans &amp; prices
            </a>
            <a
              className="btn is-outline"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              ← Back to home
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
