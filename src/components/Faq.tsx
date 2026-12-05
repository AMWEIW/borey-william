import { FAQ_ITEMS } from '../data/site';

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-head reveal">
            <p className="eyebrow">COMMON QUESTIONS</p>
            <h2 className="section-title is-left">
              QUESTIONS PEOPLE ASK FIRST
            </h2>
            <p className="faq-lede">
              Quick answers on foreign ownership, milestone payments, and
              visiting Phnom Penh.
            </p>
          </div>

          <div className="faq-list reveal">
            {FAQ_ITEMS.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary className="faq-q">
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p className="faq-a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
