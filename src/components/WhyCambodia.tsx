import { WHY_REASONS } from '../data/site';

export function WhyCambodia() {
  return (
    <section className="section why" id="why-cambodia">
      <div className="container">
        <div className="why-head reveal">
          <p className="eyebrow">THE CASE FOR PHNOM PENH</p>
          <h2 className="section-title">WHY CAMBODIA</h2>
          <p className="lede why-lede">
            Most buyers looking at Southeast Asia never look here. Four reasons
            to look.
          </p>
        </div>

        <ol className="reasons">
          {WHY_REASONS.map((reason) => (
            <li className="reason reveal" key={reason.num}>
              <span className="numeral reason-num" aria-hidden="true">
                {reason.num}
              </span>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-body">{reason.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
