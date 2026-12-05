import { useState } from 'react';

interface HowBuyingWorksProps {
  onNavigate: (to: string) => void;
  activeStepIndex?: number;
  onSelectStep?: (idx: number) => void;
  onJumpToOwnership?: () => void;
}

const STEP_CARDS = [
  {
    num: '1',
    shortTitle: 'Register',
    title: 'Register.',
    callout: 'Same Day',
    subCallout: 'Instant response',
    bullets: [
      'Floor plans & price sheet',
      'Foreign ownership legal guide',
    ],
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    num: '2',
    shortTitle: 'Tour',
    title: 'See it.',
    callout: 'Live or On-Site',
    subCallout: 'Guided walkthrough',
    bullets: [
      'Visit finished streets in Phnom Penh',
      'Or take a live video tour from home',
    ],
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="6" width="14" height="12" rx="1" />
        <path d="M16 10l6-3v10l-6-3z" />
      </svg>
    ),
  },
  {
    num: '3',
    shortTitle: 'Reserve',
    title: 'Reserve and sign.',
    callout: '30% Deposit',
    subCallout: 'Villa price locked',
    bullets: [
      'Choose your villa design & lot',
      'Sign sales agreement with fixed price',
    ],
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
        <path d="M14 3v5h5" />
        <path d="M9 13l2 2 4-4" />
      </svg>
    ),
  },
  {
    num: '4',
    shortTitle: 'Build',
    title: 'We build. You pay by milestone.',
    callout: '18–24 Months',
    subCallout: '60% paid across 3 build stages',
    bullets: [
      'Payments follow construction, not the calendar',
      '20% at pilings · 20% at roof · 20% at tile work',
    ],
    isWide: true,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21h18" />
        <path d="M5 21V9l7-5 7 5v12" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    num: '5',
    shortTitle: 'Handover',
    title: 'Handover.',
    callout: '10% Final',
    subCallout: '100% Trust Title',
    bullets: [
      'Completed villa inspection & key handover',
      'Title moves into your registered trust',
    ],
    isFinal: true,
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="8" cy="14" r="4" />
        <path d="M12 14h9l-2 3m-3-3v2.5" />
      </svg>
    ),
  },
] as const;

const MILESTONES = [
  { pct: '30%', weight: 3, stage: 'Sign' },
  { pct: '20%', weight: 2, stage: 'Pilings' },
  { pct: '20%', weight: 2, stage: 'Roof' },
  { pct: '20%', weight: 2, stage: 'Tile' },
  { pct: '10%', weight: 1, stage: 'Handover' },
] as const;

export function HowBuyingWorks({
  onNavigate,
  activeStepIndex: propActiveIndex,
  onSelectStep,
  onJumpToOwnership,
}: HowBuyingWorksProps) {
  const [localStepIndex, setLocalStepIndex] = useState(0);
  const activeIndex = propActiveIndex ?? localStepIndex;
  const setActiveIndex = onSelectStep ?? setLocalStepIndex;
  const progressPct = (activeIndex / (STEP_CARDS.length - 1)) * 100;

  return (
    <section className="section how" id="how-buying-works">
      <div className="container">
        <div className="how-head reveal">
          <div className="how-title-col">
            <p className="eyebrow">5-STEP BUYING ROADMAP</p>
            <h1 className="section-title is-left">HOW BUYING WORKS</h1>
          </div>
          <div className="how-intro-col">
            <p className="how-lede">
              Five transparent steps from inquiry to registered trust title—paid
              only as construction reaches verified milestones.
            </p>
            <a
              className="btn how-cta"
              href="/register"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/register');
              }}
            >
              Start Step 1: Register →
            </a>
          </div>
        </div>

        {/* Circle-to-circle step timeline */}
        <div
          className="how-circle-track"
          role="tablist"
          aria-label="5 buying steps"
        >
          <div className="how-track-line" aria-hidden="true">
            <span
              className="how-track-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {STEP_CARDS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;
            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`how-circle-step${isActive ? ' is-active' : ''}${
                  isPassed ? ' is-passed' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="how-circle">
                  {isPassed ? '✓' : step.num}
                </span>
                <span className="how-circle-label">{step.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* 5 scannable step cards */}
        <ol className="steps">
          {STEP_CARDS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;

            return (
              <li
                key={step.num}
                className={`step${'isWide' in step && step.isWide ? ' is-wide' : ''}${
                  'isFinal' in step && step.isFinal ? ' is-final' : ''
                }${isActive ? ' is-active' : ''}${
                  isPassed ? ' is-passed' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="step-top">
                  <span className="step-num-pill">
                    <span className="step-num-dot">
                      {isPassed ? '✓' : step.num}
                    </span>
                    <span>Step {step.num}</span>
                  </span>
                  <span className="step-icon-box">{step.icon}</span>
                </div>

                <div className="step-callout-box">
                  <span className="step-callout">{step.callout}</span>
                  <span className="step-subcallout">{step.subCallout}</span>
                </div>

                <h2 className="step-title">{step.title}</h2>

                <ul className="step-bullets">
                  {step.bullets.map((line) => (
                    <li key={line}>
                      <span className="step-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {step.num === '1' && (
                  <div className="step-action-row">
                    <a
                      className="link"
                      href="/register"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        onNavigate('/register');
                      }}
                    >
                      Request floor plans now →
                    </a>
                  </div>
                )}

                {'isFinal' in step && step.isFinal && onJumpToOwnership && (
                  <div className="step-action-row">
                    <button
                      type="button"
                      className="link step-final-link"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToOwnership();
                      }}
                    >
                      How trust ownership works ↓
                    </button>
                  </div>
                )}

                {'isWide' in step && step.isWide && (
                  <div className="step-milestone-wrap">
                    <div className="step-progress-bar" aria-hidden="true">
                      {MILESTONES.map((m, mIdx) => (
                        <span
                          key={m.stage}
                          className={`step-progress-seg seg-${mIdx + 1}`}
                          style={{ flex: m.weight }}
                        >
                          {m.pct}
                        </span>
                      ))}
                    </div>
                    <ul
                      className="step-milestones"
                      aria-label="Payment milestones"
                    >
                      {MILESTONES.map((m) => (
                        <li className="step-milestone" key={m.stage}>
                          <span className="step-milestone-pct">{m.pct}</span>
                          <span className="step-milestone-stage">
                            {m.stage}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
