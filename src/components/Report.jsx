import { useRef, useState } from 'react';
import RadarChart from './RadarChart';
import { STYLES, STYLE_ORDER, BLEND_CONNECTORS } from '../data/styles';
import { NARRATIVES } from '../data/narratives';
import { INTERACTIONS, BLEND_INTERACTION_NOTE } from '../data/interactions';
import { resolveTone } from '../utils/scoring';
import { downloadReportAsPdf } from '../utils/pdf';

export default function Report({ scores, styleResult, intake }) {
  const reportRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const { primary, secondary, isBlend } = styleResult;
  const primaryStyle = STYLES[primary];
  const tone = resolveTone(intake.overallYears);
  const narrative = NARRATIVES[primary][intake.mgmtScope][tone];
  const otherStyles = STYLE_ORDER.filter((k) => k !== primary);
  const interactionTargets = STYLE_ORDER.filter((k) => k !== primary);

  const headline = isBlend
    ? `${primaryStyle.name}–${STYLES[secondary].name}`
    : primaryStyle.name;

  async function handleDownload() {
    if (!reportRef.current) return;
    setDownloading(true);
    try {
      await downloadReportAsPdf(reportRef.current);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="shell">
      <div className="eyebrow no-print">Step 3 of 3 · Your results</div>

      <div className="btn-row no-print" style={{ marginTop: '14px', marginBottom: '8px' }}>
        <button className="btn" onClick={handleDownload} disabled={downloading}>
          {downloading ? 'Preparing PDF…' : 'Download as PDF ↓'}
        </button>
      </div>

      <div
        ref={reportRef}
        style={{
          background: 'var(--paper)',
          padding: '32px clamp(24px, 6vw, 40px) 48px',
        }}
      >
        {/* 1. Headline */}
        <section style={{ marginBottom: '44px' }}>
          <div className="eyebrow">Your dominant style</div>
          <h1
            style={{
              fontSize: 'clamp(30px, 8vw, 44px)',
              marginTop: '10px',
              color: primaryStyle.color,
              lineHeight: 1.08,
              wordBreak: 'break-word',
            }}
          >
            {headline}
          </h1>
          <p style={{ fontSize: 'clamp(16px, 4vw, 18px)', marginTop: '12px', maxWidth: '520px' }}>
            {primaryStyle.essence}
          </p>
          <div
            className="card"
            style={{
              marginTop: '20px',
              padding: '14px 18px',
              fontSize: '13px',
              color: 'var(--ink-soft)',
              lineHeight: 1.6,
            }}
          >
            Everyone has a mix of all four styles — this reflects where your
            natural tendencies are strongest.
          </div>
        </section>

        {/* 2. Visual profile */}
        <section className="card" style={{ padding: 'clamp(18px, 5vw, 28px)', marginBottom: '44px' }}>
          <div className="eyebrow" style={{ marginBottom: '8px' }}>Your profile</div>
          <RadarChart scores={scores} dominant={primary} />
          <p style={{ fontSize: '12px', color: 'var(--ink-soft)', textAlign: 'center', marginTop: '8px' }}>
            The larger the shape toward a point, the stronger that style shows up for you.
          </p>
        </section>

        {/* 3. Style explained */}
        <section style={{ marginBottom: '44px' }}>
          <div className="eyebrow">Your style, explained</div>
          <h2 style={{ fontSize: '24px', marginTop: '10px' }}>{primaryStyle.name}</h2>
          <p style={{ marginTop: '12px', lineHeight: 1.7, fontSize: '15px' }}>
            {primaryStyle.description}
          </p>
          {isBlend && (
            <p style={{ marginTop: '12px', lineHeight: 1.7, fontSize: '15px' }}>
              {BLEND_CONNECTORS[`${primary}_${secondary}`]}
            </p>
          )}
          <div className="grid-2" style={{ marginTop: '20px' }}>
            <MiniBlock label="Comes naturally to you" text={primaryStyle.comesNaturally} color={primaryStyle.color} />
            <MiniBlock label="Worth being mindful of" text={primaryStyle.worthNoting} color="var(--ink-soft)" />
          </div>
        </section>

        {/* 4. How this shows up in your work */}
        <section style={{ marginBottom: '44px' }}>
          <div className="eyebrow">How this shows up in your work</div>
          <p style={{ marginTop: '12px', lineHeight: 1.7, fontSize: '15px' }}>{narrative}</p>
        </section>

        {/* 5. Full profile at a glance */}
        <section style={{ marginBottom: '44px' }}>
          <div className="eyebrow">Your full profile at a glance</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' }}>
            {otherStyles.map((key) => (
              <div
                key={key}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '12px',
                  padding: '12px 16px',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  background: 'var(--paper-raised)',
                }}
              >
                <span className="mono" style={{ fontSize: '13px', color: STYLES[key].color, fontWeight: 600, width: '50px' }}>
                  {scores[key]}%
                </span>
                <span style={{ fontSize: '14px' }}>
                  <strong>{STYLES[key].name}</strong> — {STYLES[key].essence}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 5.5 Working with other styles */}
        <section style={{ marginBottom: '44px' }}>
          <div className="eyebrow">Working with other styles</div>
          <h2 style={{ fontSize: '22px', marginTop: '10px' }}>
            As a {primaryStyle.name}, interacting with…
          </h2>
          {isBlend && (
            <p style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '10px', lineHeight: 1.6 }}>
              {BLEND_INTERACTION_NOTE}
            </p>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
            {interactionTargets.map((targetKey) => {
              const guide = INTERACTIONS[primary][targetKey];
              const target = STYLES[targetKey];
              return (
                <div key={targetKey} className="card" style={{ padding: 'clamp(16px, 5vw, 20px) clamp(16px, 5vw, 22px)', borderLeft: `3px solid ${target.color}` }}>
                  <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '16px', marginBottom: '10px' }}>
                    {target.name}
                  </div>
                  <div className="grid-2">
                    <div>
                      <div className="mono" style={{ fontSize: '11px', color: 'var(--s)', marginBottom: '6px' }}>DO</div>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', lineHeight: 1.7 }}>
                        {guide.dos.map((d, i) => <li key={i}>{d}</li>)}
                      </ul>
                    </div>
                    <div>
                      <div className="mono" style={{ fontSize: '11px', color: 'var(--d)', marginBottom: '6px' }}>AVOID</div>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', lineHeight: 1.7 }}>
                        {guide.donts.map((d, i) => <li key={i}>{d}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Closing note */}
        <section
          className="card"
          style={{ padding: '22px', fontSize: '13px', color: 'var(--ink-soft)', lineHeight: 1.6 }}
        >
          This reflects your natural tendencies, not a fixed label — your
          style can flex depending on the situation you're in.
        </section>
      </div>
    </div>
  );
}

function MiniBlock({ label, text, color }) {
  return (
    <div className="card" style={{ padding: '16px 18px', borderTop: `3px solid ${color}` }}>
      <div className="mono" style={{ fontSize: '11px', color: 'var(--ink-soft)', marginBottom: '6px' }}>
        {label}
      </div>
      <div style={{ fontSize: '13px', lineHeight: 1.6 }}>{text}</div>
    </div>
  );
}
