import { useMemo, useState } from 'react';
import { CustomHomeSection } from '../components/CustomHomeSection';
import { PropertyPlaceholder } from '../components/PropertyPlaceholder';
import { PROJECTS, type ProjectId } from '../data/projects';
import {
  PROPERTY_CATEGORIES,
  VILLAS,
  type PropertyCategory,
} from '../data/villas';

interface VillasPageProps {
  onNavigate: (to: string) => void;
}

export function VillasPage({ onNavigate }: VillasPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    'All Properties' | PropertyCategory
  >('All Properties');
  const [projectFilter, setProjectFilter] = useState<'all' | ProjectId>('all');

  const villas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VILLAS.filter((villa) => {
      const matchesQuery =
        !q ||
        villa.name.toLowerCase().includes(q) ||
        villa.category.toLowerCase().includes(q) ||
        villa.descriptor.toLowerCase().includes(q);
      const matchesCategory =
        activeCategory === 'All Properties' ||
        villa.category === activeCategory;
      const matchesProject =
        projectFilter === 'all' || villa.projects.includes(projectFilter);
      return matchesQuery && matchesCategory && matchesProject;
    });
  }, [query, activeCategory, projectFilter]);

  return (
    <main id="main" className="villas-page">
      <section className="collection-hero">
        <img
          src="/_astro/legacy-villa-card.webp"
          alt="Borey Williams villa framed by landscaped greenery"
          fetchPriority="high"
        />
        <div className="container collection-hero-copy">
          <h1>
            Our Homes
          </h1>
        </div>
      </section>

      <section className="section villas-directory">
        <div className="container">
          <div className="directory-intro">
            <div>
              <h2>Browse Homes</h2>
            </div>
            <div className="directory-controls">
              <label className="directory-select-wrap">
                <span className="visually-hidden">Filter by project</span>
                <select
                  value={projectFilter}
                  onChange={(e) =>
                    setProjectFilter(e.target.value as 'all' | ProjectId)
                  }
                >
                  <option value="all">All Projects</option>
                  {PROJECTS.map((proj) => (
                    <option key={proj.id} value={proj.id}>
                      {proj.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="villa-search">
                <span className="visually-hidden">Search property models</span>
                <input
                  type="search"
                  placeholder="Search house name or type"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
            </div>
          </div>

          <div
            className="category-filter-bar is-left"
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

          <div className="villa-grid">
            {villas.map((villa) => (
              <article className="villa-card" key={villa.id}>
                <a
                  className="villa-card-media"
                  href={`/villas/${villa.id}`}
                  aria-label={`View details for ${villa.name}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(`/villas/${villa.id}`);
                  }}
                >
                  {villa.cardImage ? (
                    <img
                      src={villa.cardImage.src}
                      alt={villa.cardImage.alt}
                      loading="lazy"
                      className="villa-card-img"
                    />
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
                      <dt>Bathrooms</dt>
                      <dd>{villa.bathrooms}</dd>
                    </div>
                  </dl>

                  <div className="villa-card-foot">
                    <a
                      className="btn is-outline villa-card-btn"
                      href={`/villas/${villa.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(`/villas/${villa.id}`);
                      }}
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {villas.length === 0 && (
            <p className="directory-empty">
              No properties match your current filters. Reset your search or
              explore our Custom Home service below.
            </p>
          )}
        </div>
      </section>

      <CustomHomeSection onNavigate={onNavigate} />
    </main>
  );
}
