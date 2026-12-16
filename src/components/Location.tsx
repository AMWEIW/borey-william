import { useState } from 'react';
import { TRAVEL_TIMES } from '../data/site';

export function Location() {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const selectedItem = TRAVEL_TIMES.find((item) => item.label === selectedLabel);
  const projectQuery = 'Borey Williams Angkor Chey, Kambol, Phnom Penh, Cambodia';
  const mapQuery = selectedItem?.mapQuery ?? projectQuery;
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
                  title={`Map showing ${selectedItem?.label ?? 'Borey Williams'}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="location-map-foot">
                <div className="location-address">
                  <span className="location-district">{selectedItem ? (selectedItem.onsite ? 'ON SITE' : 'SELECTED DESTINATION') : 'PROJECT LOCATION'}</span>
                  <span className="location-street">
                    {selectedItem?.label ?? 'Project 2, Angkor Chey, Phnom Penh'}
                  </span>
                </div>
                {selectedItem && (
                  <button
                    className="location-project-reset"
                    type="button"
                    onClick={() => setSelectedLabel(null)}
                  >
                    Back to Borey Williams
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
              <p className="eyebrow">CONNECTED LIVING</p>
              <h2 className="section-title is-left">PLACES AROUND YOU</h2>
              <p className="location-lede">
                Select a place to see its pin on the map. Drive times vary with traffic.
              </p>
            </div>

            <div className="location-pin-list" aria-label="Nearby destinations">
              <button
                className={`location-pin${selectedLabel === null ? ' is-active' : ''}`}
                type="button"
                aria-pressed={selectedLabel === null}
                onClick={() => setSelectedLabel(null)}
              >
                <span className="location-pin-name">Borey Williams</span>
                <span className="location-pin-time">Project location</span>
              </button>
              {TRAVEL_TIMES.map((item) => (
                <button
                  className={`location-pin${selectedLabel === item.label ? ' is-active' : ''}`}
                  key={item.label}
                  type="button"
                  aria-pressed={selectedLabel === item.label}
                  onClick={() => setSelectedLabel(item.label)}
                >
                  <span className="location-pin-name">{item.label}</span>
                  <span className="location-pin-time">
                    {item.onsite ? 'On site' : `${item.value}${item.toValue ?? ''} ${item.unit}`}
                  </span>
                  {item.note && <span className="location-pin-note">{item.note}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
