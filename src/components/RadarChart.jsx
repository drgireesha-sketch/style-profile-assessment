import { STYLES, STYLE_ORDER } from '../data/styles';

const SIZE = 280;
const CENTER = SIZE / 2;
const MAX_R = 108;
const RINGS = [0.25, 0.5, 0.75, 1];

function pointOnAxis(index, total, radius) {
  // Start at top (12 o'clock), go clockwise.
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: CENTER + radius * Math.cos(angle),
    y: CENTER + radius * Math.sin(angle),
  };
}

export default function RadarChart({ scores, dominant }) {
  const total = STYLE_ORDER.length;

  const shapePoints = STYLE_ORDER.map((key, i) => {
    const r = (scores[key] / 100) * MAX_R;
    return pointOnAxis(i, total, r);
  });
  const shapePath = shapePoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div>
      {/* Chart: geometry only. No text is placed near the edges of the
          viewBox, so nothing can get clipped regardless of container width.
          Names/scores live in the HTML legend below instead. */}
      <div style={{ maxWidth: '280px', margin: '0 auto' }}>
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          width="100%"
          height="auto"
          style={{ overflow: 'visible', display: 'block' }}
          role="img"
          aria-label={`Radar chart showing Driver ${scores.D}%, Inspirer ${scores.I}%, Steadier ${scores.S}%, Calibrator ${scores.C}%`}
        >
          {/* Grid rings */}
          {RINGS.map((f) => {
            const pts = STYLE_ORDER.map((_, i) => pointOnAxis(i, total, MAX_R * f))
              .map((p) => `${p.x},${p.y}`)
              .join(' ');
            return (
              <polygon key={f} points={pts} fill="none" stroke="var(--line)" strokeWidth="1" />
            );
          })}

          {/* Axis lines */}
          {STYLE_ORDER.map((key, i) => {
            const p = pointOnAxis(i, total, MAX_R);
            return (
              <line
                key={key}
                x1={CENTER}
                y1={CENTER}
                x2={p.x}
                y2={p.y}
                stroke="var(--line)"
                strokeWidth="1"
              />
            );
          })}

          {/* Data shape */}
          <polygon
            points={shapePath}
            fill="var(--ink)"
            fillOpacity="0.08"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {STYLE_ORDER.map((key, i) => {
            const p = shapePoints[i];
            return (
              <circle
                key={key}
                cx={p.x}
                cy={p.y}
                r={key === dominant ? 6 : 4}
                fill={STYLES[key].color}
                stroke="var(--paper-raised)"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>

      {/* Legend: plain HTML, wraps naturally at any screen width */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '10px',
          marginTop: '24px',
        }}
      >
        {STYLE_ORDER.map((key) => {
          const isDominant = key === dominant;
          const s = STYLES[key];
          return (
            <div
              key={key}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                border: `1px solid ${isDominant ? s.color : 'var(--line)'}`,
                borderRadius: 'var(--radius)',
                background: isDominant ? 'var(--paper-raised)' : 'transparent',
              }}
            >
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  minWidth: '10px',
                  borderRadius: '50%',
                  background: s.color,
                }}
              />
              <span style={{ fontSize: '13px', fontWeight: isDominant ? 600 : 500 }}>
                {s.name}
              </span>
              <span
                className="mono"
                style={{ marginLeft: 'auto', fontSize: '13px', color: 'var(--ink-soft)' }}
              >
                {scores[key]}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
