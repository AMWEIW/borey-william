import { INTRO_STATS } from '../data/site';

export function Intro() {
  return (
    <section className="section intro" id="intro">
      <div className="container">
        <div className="intro-head reveal">
          <p className="eyebrow intro-eyebrow">
            BOREY WILLIAMS · PHNOM PENH, CAMBODIA
          </p>
          <h2 className="section-title">HOMES YOU FALL IN LOVE WITH</h2>
          <p className="lede intro-lede">
            Borey Williams has spent eight years building one thing: a real
            community of well designed homes on the west side of Phnom Penh.
            Four villa designs. Tree-lined streets. A K-12 international school
            inside the gates. Everything you see on this page is built,
            photographed as it stands, and open for you to visit.
          </p>
        </div>

        <ul className="stats reveal">
          {INTRO_STATS.map((stat) => (
            <li className="stat" key={stat.label}>
              <span className="numeral">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
