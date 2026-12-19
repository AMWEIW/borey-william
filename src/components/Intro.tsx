import { INTRO_STATS } from '../data/site';

export function Intro() {
  return (
    <section className="section intro" id="intro">
      <div className="container">
        <div className="intro-head reveal">
          <p className="eyebrow intro-eyebrow">
            BOREY WILLIAMS · PHNOM PENH, CAMBODIA
          </p>
          <h2 className="section-title">A HOME. A COMMUNITY. A FUTURE.</h2>
          <p className="lede intro-lede">
            For eight years, Borey Williams has been growing a welcoming
            residential community on Phnom Penh’s west side. Discover seven
            villa designs, tree-lined streets, and a K–12 international school
            within the gates. Come see the community for yourself.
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
