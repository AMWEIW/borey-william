import { useState } from 'react';
import { setInterest } from '../utils/attribution';

interface OwnershipProps {
  onNavigate: (to: string) => void;
  activeStepIndex?: number;
  onJumpToStep?: (stepIndex: number) => void;
}

const MARKETS = [
  {
    market: 'Cambodia',
    gets: '100% landed home via registered trust',
    badge: '✓ Full Ownership',
    isOurs: true,
    takeaway:
      'A licensed trustee holds the hard title while the government Trust Regulator registers you as the owner.',
  },
  {
    market: 'Thailand',
    gets: '30-year lease or 49% share',
    badge: '✕ Limited',
    isOurs: false,
    takeaway:
      'Foreigners cannot own landed houses outright—only 30-year leases or minority company shares.',
  },
  {
    market: 'Vietnam',
    gets: '50-year leasehold only',
    badge: '✕ Leasehold',
    isOurs: false,
    takeaway:
      'Foreign buyers are capped at 50-year leases rather than permanent ownership.',
  },
  {
    market: 'Indonesia',
    gets: 'Use rights, no title',
    badge: '✕ No Title',
    isOurs: false,
    takeaway:
      'Freehold land is reserved for citizens; foreigners use time-limited use rights.',
  },
  {
    market: 'Malaysia',
    gets: 'RM1M+ minimum + state approval',
    badge: '✕ Restricted',
    isOurs: false,
    takeaway:
      'Requires state approval and high minimum property price floors.',
  },
  {
    market: 'Philippines',
    gets: 'Condos only, no landed homes',
    badge: '✕ Condos Only',
    isOurs: false,
    takeaway:
      'Foreign buyers cannot own landed houses or land directly.',
  },
] as const;

const SIMPLE_PILLARS = [
  {
    num: '01',
    tag: 'Phillip Trust',
    title: 'Licensed Trustee Holds Title',
    bullets: [
      'Holds the hard title strictly on your instructions',
      'Cannot live in, rent, or sell your home',
    ],
  },
  {
    num: '02',
    tag: 'Not a Nominee',
    title: 'Registered in Your Name',
    bullets: [
      "Filed with Cambodia's Trust Regulator (2019 Law)",
      'Official trust certificate issued in your name',
    ],
  },
  {
    num: '03',
    tag: '100% Control',
    title: 'You Keep Every Right',
    bullets: [
      'Live in it, lease it, or sell to any buyer',
      'Leave it to your heirs & renew routinely',
    ],
  },
] as const;

export function Ownership({
  onNavigate,
  activeStepIndex,
  onJumpToStep,
}: OwnershipProps) {
  const [selectedMarket, setSelectedMarket] = useState<string>('Cambodia');
  const activeMarket =
    MARKETS.find((m) => m.market === selectedMarket) ?? MARKETS[0];

  return (
    <section className="section is-mist ownership" id="ownership">
      <div className="container">
        {onJumpToStep && (
          <div className="ownership-bridge">
            <div className="ownership-bridge-info">
              <span className="ownership-bridge-eyebrow">
                CONNECTED TO STEP 5 · HANDOVER
              </span>
              <p className="ownership-bridge-text">
                At handover, your villa title moves into your registered
                trust—100% in your name.
              </p>
            </div>
            <div className="ownership-bridge-actions">
              <button
                type="button"
                className="btn is-outline ownership-bridge-btn"
                onClick={() =>
                  onJumpToStep(activeStepIndex === 4 ? 0 : 4)
                }
              >
                {activeStepIndex === 4
                  ? '↑ Review Step 1: Register'
                  : '↑ Jump to Step 5: Handover'}
              </button>
            </div>
          </div>
        )}

        <div className="ownership-head reveal">
          <div className="ownership-title-col">
            <p className="eyebrow ownership-eyebrow">
              WHY BUY IN CAMBODIA
            </p>
            <h2 className="section-title is-left">100% FOREIGN OWNERSHIP</h2>
          </div>
          <div className="ownership-copy-col">
            <p className="ownership-hook">
              Cambodia is the only country in Southeast Asia where foreigners can
              own 100% of a landed villa legally—through a government-registered
              trust in your own name.
            </p>
          </div>
        </div>

        <div className="ownership-split">
          <div className="compare-card">
            <div className="compare-header-row">
              <h3 className="compare-title">
                Southeast Asia Comparison
              </h3>
              <span className="compare-hint">Tap a country</span>
            </div>

            <ul className="compare-rows">
              {MARKETS.map((row) => {
                const isSelected = row.market === selectedMarket;
                return (
                  <li
                    key={row.market}
                    className={`compare-row${row.isOurs ? ' is-ours' : ''}${
                      isSelected ? ' is-selected' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="compare-row-btn"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedMarket(row.market)}
                    >
                      <span className="compare-market">{row.market}</span>
                      <span className="compare-gets">{row.gets}</span>
                      <span
                        className={`compare-badge${
                          row.isOurs ? ' is-ours' : ''
                        }`}
                      >
                        {row.badge}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="compare-insight" aria-live="polite">
              <strong>{activeMarket.market}:</strong> {activeMarket.takeaway}
            </div>

            <p className="fine compare-note">
              Summary of typical rules. Always seek independent legal advice.
            </p>
          </div>

          <aside className="proof-card">
            <div className="proof-top">
              <p className="eyebrow">PROVEN LEGAL ROUTE</p>
              <span className="numeral proof-value">$1.7 billion</span>
              <p className="proof-label">
                Already invested in Cambodia through registered trusts (~90% in
                real estate).
              </p>

              <ul className="proof-checks">
                <li>
                  <span aria-hidden="true">✓</span> Legal since Cambodia&apos;s
                  2019 Trust Law
                </li>
                <li>
                  <span aria-hidden="true">✓</span> Guide written for your own
                  lawyer to review
                </li>
              </ul>
            </div>

            <div className="proof-cta">
              <a
                className="btn is-block"
                href="/register"
                onClick={(e) => {
                  e.preventDefault();
                  setInterest('ownership-guide');
                  onNavigate('/register');
                }}
              >
                Get the ownership guide
              </a>
              <p className="fine proof-cta-note">
                Includes trust deed overview, fees &amp; timeline.
              </p>
            </div>
          </aside>
        </div>

        <ul className="pillars reveal">
          {SIMPLE_PILLARS.map((pillar) => (
            <li className="pillar" key={pillar.num}>
              <div className="pillar-top">
                <span className="pillar-num" aria-hidden="true">
                  {pillar.num}
                </span>
                <span className="pillar-tag">{pillar.tag}</span>
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <ul className="pillar-bullets">
                {pillar.bullets.map((line) => (
                  <li key={line}>
                    <span className="pillar-check" aria-hidden="true">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
