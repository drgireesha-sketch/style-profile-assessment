import { STYLES, STYLE_ORDER } from '../data/styles';

export default function Landing({ onStart }) {
  return (
    <div className="shell">
      <div className="eyebrow">Behavioral style profile</div>
      <h1 style={{ fontSize: 'clamp(28px, 8vw, 40px)', marginTop: '10px', lineHeight: 1.12 }}>
        Understand how you naturally work.
      </h1>
      <p style={{ fontSize: 'clamp(15px, 4vw, 17px)', color: 'var(--ink-soft)', marginTop: '18px', maxWidth: '560px', lineHeight: 1.6 }}>
        This is a short self-assessment that identifies your dominant working
        style — how you make decisions, communicate, and approach your work.
        It takes about 10 minutes. There are no right or wrong answers.
      </p>

      <div className="grid-2" style={{ marginTop: '36px' }}>
        {STYLE_ORDER.map((key) => {
          const s = STYLES[key];
          return (
            <div
              key={key}
              className="card"
              style={{ padding: '18px 20px', borderLeft: `3px solid ${s.color}` }}
            >
              <div className="mono" style={{ fontSize: '11px', color: 'var(--ink-soft)' }}>
                {key}
              </div>
              <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '17px', marginTop: '2px' }}>
                {s.name}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '6px', lineHeight: 1.4 }}>
                {s.essence}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ padding: '20px 22px', marginTop: '28px' }}>
        <p style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
          Everyone has a mix of all four styles — this reflects where your
          natural tendencies are strongest, not a fixed label. A few quick
          details first help us tailor how your report reads.
        </p>
      </div>

      <div className="btn-row">
        <button className="btn" onClick={onStart}>
          Begin assessment →
        </button>
      </div>
    </div>
  );
}
