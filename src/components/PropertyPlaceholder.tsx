import type { VillaData } from '../data/villas';

interface PropertyPlaceholderProps {
  villa: Pick<
    VillaData,
    'name' | 'category' | 'buildingDimensions' | 'lotDimensions'
  >;
  compact?: boolean;
}

export function PropertyPlaceholder({
  villa,
  compact = false,
}: PropertyPlaceholderProps) {
  return (
    <div
      className={`arch-placeholder${compact ? ' is-compact' : ''}`}
      role="img"
      aria-label={`${villa.name} architectural profile — official photography available upon request`}
    >
      <svg
        className="arch-placeholder-svg"
        viewBox="0 0 360 200"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="24"
          y1="164"
          x2="336"
          y2="164"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <rect
          x="76"
          y="78"
          width="208"
          height="86"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M64 78L180 34L296 78"
          stroke="currentColor"
          strokeOpacity="0.7"
          strokeWidth="1.4"
        />
        <rect
          x="100"
          y="100"
          width="42"
          height="36"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <rect
          x="159"
          y="104"
          width="42"
          height="60"
          stroke="#B99A65"
          strokeOpacity="0.75"
          strokeWidth="1.2"
        />
        <rect
          x="218"
          y="100"
          width="42"
          height="36"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>
      <div className="arch-placeholder-meta">
        <span className="arch-placeholder-cat">{villa.category}</span>
        <strong className="arch-placeholder-name">{villa.name}</strong>
        <span className="arch-placeholder-dims">
          Building {villa.buildingDimensions} · Land {villa.lotDimensions}
        </span>
        <span className="arch-placeholder-note">
          Official exterior photography available on request
        </span>
      </div>
    </div>
  );
}
