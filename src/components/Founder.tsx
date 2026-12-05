export function Founder() {
  return (
    <section className="section is-flush founder" id="founder">
      <div className="split">
        <div className="split-media founder-media">
          <picture className="photo">
            <img
              src="/_astro/founder-william-naramore.webp"
              alt="William T. Naramore, founder and CEO of Borey Williams"
              loading="lazy"
              decoding="async"
              fetchPriority="auto"
              data-image="full-width"
              data-image-fit="cover"
              data-image-pos="center"
              width={900}
              height={1600}
            />
          </picture>
        </div>
        <div className="split-body stack reveal">
          <h2 className="section-title is-left">A NOTE FROM THE FOUNDER</h2>
          <div className="prose">
            <p>
              I am an American. I came to Cambodia twenty years ago and never
              left.
            </p>
            <p>
              Eight years ago I started Borey Williams with a simple idea: build
              homes people fall in love with, and make buying one the best
              experience in the country. 521 delivered homes later, that is
              still the whole plan.
            </p>
            <p>
              If you have never thought about Cambodia, I understand. I had not
              either. Come and see it, in person or on a live video tour, and
              decide for yourself.
            </p>
          </div>
          <p className="founder-sig">William T. Naramore, Founder and CEO</p>
        </div>
      </div>
    </section>
  );
}
