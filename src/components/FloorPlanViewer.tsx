import { useState } from 'react';
import type { VillaData } from '../data/villas';
import { setInterest, setVillaInterest } from '../utils/attribution';

interface FloorPlanViewerProps {
  villa: VillaData;
  onNavigate: (to: string) => void;
}

export function FloorPlanViewer({ villa, onNavigate }: FloorPlanViewerProps) {
  const [activeLevelId, setActiveLevelId] = useState<'ground' | 'upper'>(
    villa.floorPlans[0]?.id ?? 'ground',
  );
  const activePlan =
    villa.floorPlans.find((plan) => plan.id === activeLevelId) ??
    villa.floorPlans[0];

  if (!activePlan) return null;

  return (
    <div className="floorplan-viewer" id="floor-plans">
      <div className="floorplan-head">
        <div>
          <p className="eyebrow">ARCHITECTURAL LAYOUTS</p>
          <h3 className="floorplan-title">
            {villa.name} Floor Plans &amp; Spatial Breakdown
          </h3>
        </div>

        <div
          className="floorplan-tabs"
          role="tablist"
          aria-label={`${villa.name} floor levels`}
        >
          {villa.floorPlans.map((plan) => {
            const isSelected = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`floorplan-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveLevelId(plan.id)}
              >
                {plan.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="floorplan-grid" role="tabpanel">
        <div className="floorplan-blueprint">
          <div className="floorplan-blueprint-header">
            <span className="floorplan-level-badge">{activePlan.label}</span>
            <span className="floorplan-dims-tag">
              Home {villa.buildingDimensions} · Lot {villa.lotDimensions}
            </span>
          </div>

          <div className="floorplan-zones-diagram" aria-label={`${activePlan.label} layout zones`}>
            {activePlan.spaces.map((space, idx) => (
              <div className="floorplan-zone-box" key={space}>
                <span className="floorplan-zone-idx">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="floorplan-zone-name">{space}</span>
              </div>
            ))}
          </div>

          <p className="fine floorplan-disclaimer">
            Spatial overview based on Borey Williams specifications. Request the
            official dimensioned architectural CAD sheet for exact room-by-room
            measurements.
          </p>
        </div>

        <div className="floorplan-summary-panel">
          <p className="eyebrow">LEVEL OVERVIEW</p>
          <h4>{activePlan.label}</h4>
          <p className="floorplan-summary-copy">{activePlan.summary}</p>

          <dl className="floorplan-metrics">
            <div>
              <dt>Floors</dt>
              <dd>{villa.floors}</dd>
            </div>
            <div>
              <dt>Building footprint</dt>
              <dd>{villa.buildingDimensions}</dd>
            </div>
            <div>
              <dt>Land dimensions</dt>
              <dd>{villa.lotDimensions}</dd>
            </div>
            <div>
              <dt>Parking</dt>
              <dd>{villa.parking}</dd>
            </div>
          </dl>

          <div className="floorplan-actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setVillaInterest(villa.id);
                setInterest('floor-plans');
                onNavigate('/register');
              }}
            >
              Request Dimensioned Floor Plan PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
