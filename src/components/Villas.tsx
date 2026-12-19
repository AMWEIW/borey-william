import { useEffect, useRef, useState } from 'react';
import { VILLAS, type VillaData } from '../data/villas';
import { setVillaInterest } from '../utils/attribution';
import { Gallery } from './Gallery';
import type { LightboxItem } from './Lightbox';
import { VideoEmbed } from './VideoEmbed';

interface VillaDialogProps {
  villa: VillaData | null;
  onClose: () => void;
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
  onNavigate: (to: string) => void;
}

function VillaDialog({
  villa,
  onClose,
  onOpenLightbox,
  onNavigate,
}: VillaDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (villa) {
      if (!dialog.open) {
        dialog.showModal();
        window.dispatchEvent(
          new CustomEvent('bw:villa-open', { detail: { villa: villa.name } }),
        );
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [villa]);

  return (
    <dialog
      ref={dialogRef}
      className="villa-dialog"
      id={villa ? `villa-${villa.id}` : 'villa-dialog'}
      aria-labelledby={villa ? `villa-${villa.id}-title` : undefined}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      onClose={onClose}
    >
      {villa && (
        <div className="villa-dialog-inner">
          <button
            className="villa-dialog-close"
            type="button"
            aria-label="Close"
            onClick={onClose}
          >
            <span aria-hidden="true">&times;</span>
          </button>
          <header className="villa-dialog-head">
            <h3
              className="villa-dialog-title"
              id={`villa-${villa.id}-title`}
            >
              {villa.name}
            </h3>
            <p className="villa-dialog-descriptor">{villa.descriptor}</p>
          </header>

          <Gallery
            key={villa.id}
            id={`villa-${villa.id}-gallery`}
            ariaLabel={`${villa.name} photos`}
            tabs={villa.tabs}
            onOpenLightbox={onOpenLightbox}
          />

          <div className="villa-dialog-walkthrough">
            <h4 className="villa-dialog-subtitle">WALK THROUGH IT</h4>
            <VideoEmbed
              key={villa.id}
              embedUrl={villa.walkthrough.embedUrl}
              title={villa.walkthrough.title}
              posterSrc={villa.walkthrough.posterSrc}
              posterAlt={villa.walkthrough.title}
              posterWidth={villa.walkthrough.posterWidth}
              posterHeight={villa.walkthrough.posterHeight}
              playLabel={`Play the ${villa.name} walkthrough`}
            />
          </div>

          <div className="villa-dialog-details">
            <dl className="villa-dialog-specs">
              <div>
                <dt>Built area</dt>
                <dd>{villa.builtArea}</dd>
              </div>
              <div>
                <dt>Lot size</dt>
                <dd>
                  {villa.lotSize}
                  <span className="villa-dialog-dims">
                    {villa.lotDimensions}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Bedrooms</dt>
                <dd>{villa.bedrooms}</dd>
              </div>
              <div>
                <dt>Bathrooms</dt>
                <dd>{villa.bathrooms}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd className="villa-dialog-price">{villa.price}</dd>
              </div>
            </dl>
            <div className="villa-dialog-text prose">
              <p>{villa.description}</p>
            </div>
            <a
              className="btn villa-dialog-cta"
              href="/register"
              onClick={(e) => {
                e.preventDefault();
                setVillaInterest(villa.id);
                onClose();
                onNavigate('/register');
              }}
            >
              Get floor plans and prices
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

interface VillasProps {
  onOpenLightbox: (
    src: string,
    alt: string,
    items?: LightboxItem[],
    index?: number,
  ) => void;
  onNavigate: (to: string) => void;
}

export function Villas({ onOpenLightbox, onNavigate }: VillasProps) {
  const [selectedVilla, setSelectedVilla] = useState<VillaData | null>(null);

  return (
    <section className="section villas" id="villas">
      <div className="container">
        <div className="villas-head reveal">
          <p className="eyebrow villas-eyebrow">FIND YOUR HOME</p>
          <h2 className="section-title">THE VILLA COLLECTION</h2>
          <p className="lede villas-lede">
            Explore seven distinct designs, each a private home on its own lot.
            Prices are shown in US dollars.
          </p>
        </div>
        <ul className="villa-grid">
          {VILLAS.map((villa) => (
            <li className="villa-card reveal" key={villa.id}>
              <button
                className="villa-card-media"
                type="button"
                aria-label={`View this villa: ${villa.name}`}
                tabIndex={-1}
                onClick={() => setSelectedVilla(villa)}
              >
                <picture className="photo">
                  <img
                    src={villa.cardImage.src}
                    alt={villa.cardImage.alt}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="auto"
                    data-image="constrained"
                    data-image-fit="cover"
                    data-image-pos="center"
                    width={villa.cardImage.width}
                    height={villa.cardImage.height}
                    className="villa-card-img"
                  />
                </picture>
              </button>
              <div className="villa-card-body">
                <div className="villa-card-head">
                  <div className="villa-card-title-row">
                    <h3 className="villa-card-name">{villa.name}</h3>
                    <p className="villa-card-price">{villa.price}</p>
                  </div>
                  <p className="villa-card-descriptor">{villa.descriptor}</p>
                </div>

                <dl className="villa-card-specs">
                  <div>
                    <dt>Built area</dt>
                    <dd>{villa.builtArea}</dd>
                  </div>
                  <div>
                    <dt>Lot size</dt>
                    <dd>{villa.lotSize}</dd>
                  </div>
                  <div>
                    <dt>Bedrooms</dt>
                    <dd>{villa.bedrooms}</dd>
                  </div>
                  <div>
                    <dt>Bathrooms</dt>
                    <dd>{villa.bathrooms}</dd>
                  </div>
                </dl>

                <div className="villa-card-foot">
                  <button
                    className="link villa-card-link"
                    type="button"
                    onClick={() => setSelectedVilla(villa)}
                  >
                    View this villa →
                  </button>
                  <a className="villa-detail-route" href={`/villas/${villa.id}`} onClick={(e) => { e.preventDefault(); onNavigate(`/villas/${villa.id}`); }}>Explore full details <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="fine villa-smallprint" aria-hidden="true">
          &nbsp;
        </p>
      </div>

      <VillaDialog
        villa={selectedVilla}
        onClose={() => setSelectedVilla(null)}
        onOpenLightbox={onOpenLightbox}
        onNavigate={onNavigate}
      />
    </section>
  );
}
