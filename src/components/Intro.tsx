import { ABOUT_PILLARS, INTRO_STATS } from '../data/site';

export function Intro() {
  return (
    <section className="section intro" id="about">
      <div className="container">
        <div className="intro-head reveal">
          <p className="eyebrow intro-eyebrow">
            ABOUT BOREY WILLIAMS · PHNOM PENH, CAMBODIA
          </p>
          <h2 className="section-title">American Living. Built for Generations.</h2>
          <p className="lede intro-lede">
            American-inspired communities for modern family life in Cambodia.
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

        <ul className="about-pillars-grid reveal">
          {ABOUT_PILLARS.map((pillar) => (
            <li className="about-pillar-card" key={pillar.num}>
              <span className="about-pillar-icon" aria-hidden="true">{['⌂', '▦', '✓', '◇'][Number(pillar.num) - 1]}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
