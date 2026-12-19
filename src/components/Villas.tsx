import { useMemo, useState } from 'react';
import {
  PROPERTY_CATEGORIES,
  VILLAS,
  type PropertyCategory,
} from '../data/villas';
import { PropertyPlaceholder } from './PropertyPlaceholder';

interface VillasProps {
  onNavigate: (to: string) => void;
}

export function Villas({ onNavigate }: VillasProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All Properties' | PropertyCategory
  >('All Properties');

  const filteredVillas = useMemo(() => {
    if (activeCategory === 'All Properties') return VILLAS;
    return VILLAS.filter((villa) => villa.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="section villas" id="villas">
      <div className="container">
        <div className="villas-head reveal">
          <p className="eyebrow villas-eyebrow">EXPLORE OUR HOMES</p>
          <h2 className="section-title">THE BOREY WILLIAMS COLLECTION</h2>
          <p className="lede villas-lede">
            Discover eight American-style residential designs across our
            Phnom Penh communities, plus our bespoke Custom Home service.
          </p>
        </div>

        <div
          className="category-filter-bar"
          role="tablist"
          aria-label="Filter properties by category"
        >
          {PROPERTY_CATEGORIES.map((category) => {
            const count =
              category === 'All Properties'
                ? VILLAS.length
                : VILLAS.filter((v) => v.category === category).length;
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`filter-pill${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="filter-pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        <ul className="villa-grid">
          {filteredVillas.map((villa) => (
            <li className="villa-card reveal is-visible" key={villa.id}>
              <a
                className="villa-card-media"
                href={`/villas/${villa.id}`}
                aria-label={`View details for ${villa.name}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/villas/${villa.id}`);
                }}
              >
                {villa.cardImage ? (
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
                ) : (
                  <PropertyPlaceholder villa={villa} compact />
                )}
                <span className="villa-card-badge">{villa.category}</span>
              </a>

              <div className="villa-card-body">
                <div className="villa-card-head">
                  <div className="villa-card-title-row">
                    <h3 className="villa-card-name">{villa.name}</h3>
                    <p
                      className={`villa-card-price${
                        villa.price.startsWith('$') ? '' : ' is-inquiry'
                      }`}
                    >
                      {villa.price.startsWith('$')
                        ? `From ${villa.price}`
                        : villa.price}
                    </p>
                  </div>
                  <p className="villa-card-descriptor">{villa.descriptor}</p>
                </div>

                <dl className="villa-card-specs">
                  <div>
                    <dt>Land size</dt>
                    <dd>{villa.lotSize}</dd>
                  </div>
                  <div>
                    <dt>Home size</dt>
                    <dd>{villa.builtArea}</dd>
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
                  <a
                    className="btn is-outline villa-card-btn"
                    href={`/villas/${villa.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/villas/${villa.id}`);
                    }}
                  >
                    View Details →
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
