import { TRAVEL_TIMES } from '../data/site';

export function Location() {
  return (
    <section className="section is-mist location" id="location">
      <div className="container">
        <div className="location-grid">
          <div className="location-map reveal">
            <div className="location-map-card">
              <div className="map-frame">
                <iframe
                  src="https://maps.google.com/maps?q=Borey%20Williams%20Angkor%20Chey%2C%20Kambol%2C%20Phnom%20Penh&ll=11.5789248,104.7647872&z=13&hl=en&output=embed"
                  title="Map showing Borey Williams in Kambol District, west of Phnom Penh"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="location-map-foot">
                <div className="location-address">
                  <span className="location-district">
                    Kambol District · West Phnom Penh
                  </span>
                  <span className="location-street">
                    Project 2, Angkor Chey, Phnom Penh
                  </span>
                </div>
                <a
                  className="btn is-outline location-map-btn"
                  href="https://maps.app.goo.gl/uWLA4miQzuuFPMmW9"
                  target="_blank"
                  rel="noopener"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
          </div>

          <div className="location-times reveal">
            <div className="location-head">
              <p className="eyebrow">CONNECTED LIVING</p>
              <h2 className="section-title is-left">TRAVEL TIMES</h2>
              <p className="location-lede">
                Everything you need day to day—from an international K-12
                school inside the gates to hospitals, malls, and the new
                airport.
              </p>
            </div>

            <ul className="times">
              {TRAVEL_TIMES.map((item) => (
                <li
                  className={`time${item.onsite ? ' is-onsite' : ''}`}
                  key={item.label}
                >
                  <div className="time-top">
                    {item.onsite ? (
                      <span className="time-onsite-badge">On site</span>
                    ) : (
                      <span className="time-value">
                        <span className="numeral time-num">
                          {item.value}
                          {item.toValue && (
                            <span className="time-to">{item.toValue}</span>
                          )}
                        </span>
                        <span className="time-unit">{item.unit}</span>
                      </span>
                    )}
                  </div>
                  <div className="time-label">
                    <span>{item.label}</span>
                    {item.note && (
                      <span className="time-note">{item.note}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
