import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectId } from '../data/projects';
import { TRAVEL_TIMES, type ConnectivityCategory } from '../data/site';

const CONNECTIVITY_CATEGORIES: ConnectivityCategory[] = [
  'All',
  'Shopping Centers',
  'Schools',
  'Hospitals & Clinics',
  'Main Roads & Airport',
  'Landmarks',
];

export function Location() {
  const [selectedProjectId, setSelectedProjectId] =
    useState<ProjectId>('angkor-chey');
  const [selectedCategory, setSelectedCategory] =
    useState<ConnectivityCategory>('All');
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return TRAVEL_TIMES;
    return TRAVEL_TIMES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const selectedItem = TRAVEL_TIMES.find(
    (item) => item.label === selectedLabel,
  );
  const mapQuery = selectedItem?.mapQuery ?? activeProject.mapQuery;
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <section className="section is-mist location" id="location">
      <div className="container">
        <div className="location-grid">
          <div className="location-map reveal">
            <div className="location-map-card">
              <div className="map-frame">
                <iframe
                  src={mapUrl}
                  title={`Map showing ${selectedItem?.label ?? activeProject.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="location-map-foot">
                <div className="location-address">
                  <span className="location-district">
                    {selectedItem
                      ? selectedItem.onsite
                        ? 'ON SITE · ANGKOR CHEY'
                        : selectedItem.category.toUpperCase()
                      : `${activeProject.shortName.toUpperCase()} LOCATION`}
                  </span>
                  <span className="location-street">
                    {selectedItem?.label ?? activeProject.location}
                  </span>
                </div>
                {selectedItem && (
                  <button
                    className="location-project-reset"
                    type="button"
                    onClick={() => setSelectedLabel(null)}
                  >
                    Back to {activeProject.shortName}
                  </button>
                )}
                <a
                  className="btn is-outline location-map-btn"
                  href={mapsLink}
                  target="_blank"
                  rel="noopener"
                >
                  Open pin in Google Maps ↗
                </a>
              </div>
            </div>
          </div>

          <div className="location-times reveal">
            <div className="location-head">
              <p className="eyebrow">LOCATION &amp; CONNECTIVITY</p>
              <h2 className="section-title is-left">CONNECTED LIVING IN KAMBOL</h2>
              <p className="location-lede">
                Switch between our two Kambol District developments or select a
                nearby destination to inspect its map pin. Drive times vary with
                traffic.
              </p>
            </div>

            <div
              className="location-project-switch"
              role="group"
              aria-label="Project map selector"
            >
              {PROJECTS.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  className={`filter-pill${
                    proj.id === selectedProjectId && selectedLabel === null
                      ? ' is-active'
                      : ''
                  }`}
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setSelectedLabel(null);
                  }}
                >
                  {proj.shortName}
                </button>
              ))}
            </div>

            <div
              className="location-cat-pills"
              role="tablist"
              aria-label="Filter nearby landmarks"
            >
              {CONNECTIVITY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`location-cat-pill${
                    selectedCategory === cat ? ' is-active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="location-pin-list" aria-label="Nearby destinations">
              <button
                className={`location-pin${selectedLabel === null ? ' is-active' : ''}`}
                type="button"
                aria-pressed={selectedLabel === null}
                onClick={() => setSelectedLabel(null)}
              >
                <span className="location-pin-name">
                  {activeProject.name}
                  <small className="location-pin-sub">
                    {activeProject.location}
                  </small>
                </span>
                <span className="location-pin-time">Project site</span>
              </button>
              {visibleItems.map((item) => (
                <button
                  className={`location-pin${selectedLabel === item.label ? ' is-active' : ''}`}
                  key={item.label}
                  type="button"
                  aria-pressed={selectedLabel === item.label}
                  onClick={() => setSelectedLabel(item.label)}
                >
                  <span className="location-pin-name">
                    {item.label}
                    {item.note && (
                      <small className="location-pin-sub">{item.note}</small>
                    )}
                  </span>
                  <span className="location-pin-time">
                    {item.onsite
                      ? 'On site'
                      : `${item.value}${item.toValue ?? ''} ${item.unit}`}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
