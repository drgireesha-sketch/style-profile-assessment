import { useState } from 'react';
import { MGMT_SCOPE_OPTIONS } from '../data/narratives';

export default function Intake({ onSubmit }) {
  const [overallYears, setOverallYears] = useState('');
  const [roleYears, setRoleYears] = useState('');
  const [mgmtScope, setMgmtScope] = useState('');
  const [error, setError] = useState('');

  function validate() {
    const oy = Number(overallYears);
    const ry = Number(roleYears);

    if (overallYears === '' || roleYears === '' || !mgmtScope) {
      return 'Please complete all three fields.';
    }
    if (!Number.isInteger(oy) || oy < 0 || oy > 50) {
      return 'Overall experience should be a whole number between 0 and 50.';
    }
    if (!Number.isInteger(ry) || ry < 0 || ry > 50) {
      return 'Tenure in current role should be a whole number between 0 and 50.';
    }
    if (ry > oy) {
      return 'Tenure in current role cannot exceed overall years of experience.';
    }
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError('');
    onSubmit({
      overallYears: Number(overallYears),
      roleYears: Number(roleYears),
      mgmtScope,
    });
  }

  return (
    <div className="shell">
      <div className="eyebrow">Step 1 of 3</div>
      <h2 style={{ fontSize: 'clamp(22px, 6vw, 28px)', marginTop: '10px' }}>A little context first</h2>
      <p style={{ color: 'var(--ink-soft)', marginTop: '10px', fontSize: '15px', lineHeight: 1.6 }}>
        These details help tailor how your results are framed. They don't
        change the questions you'll answer.
      </p>

      <form onSubmit={handleSubmit} className="card" style={{ padding: 'clamp(20px, 6vw, 28px)', marginTop: '28px' }}>
        <Field label="Overall years of work experience" hint="Round to the nearest whole year">
          <input
            type="number"
            min="0"
            max="50"
            step="1"
            value={overallYears}
            onChange={(e) => setOverallYears(e.target.value)}
            className="mono"
            style={inputStyle}
            placeholder="e.g. 6"
          />
        </Field>

        <Field label="Tenure in your current role" hint="Round to the nearest whole year">
          <input
            type="number"
            min="0"
            max="50"
            step="1"
            value={roleYears}
            onChange={(e) => setRoleYears(e.target.value)}
            className="mono"
            style={inputStyle}
            placeholder="e.g. 2"
          />
        </Field>

        <Field label="People management scope">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
            {MGMT_SCOPE_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  border: `1px solid ${mgmtScope === opt.value ? 'var(--ink)' : 'var(--line)'}`,
                  borderRadius: 'var(--radius)',
                  background: mgmtScope === opt.value ? 'var(--line-soft)' : 'transparent',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                <input
                  type="radio"
                  name="mgmtScope"
                  value={opt.value}
                  checked={mgmtScope === opt.value}
                  onChange={(e) => setMgmtScope(e.target.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </Field>

        {error && (
          <p style={{ color: 'var(--d)', fontSize: '13px', marginTop: '18px' }}>{error}</p>
        )}

        <div className="btn-row">
          <button type="submit" className="btn">
            Continue to questions →
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <label style={{ fontSize: '14px', fontWeight: 600, display: 'block' }}>{label}</label>
      {hint && (
        <div style={{ fontSize: '12px', color: 'var(--ink-soft)', marginTop: '2px' }}>{hint}</div>
      )}
      {children}
    </div>
  );
}

const inputStyle = {
  marginTop: '8px',
  width: '160px',
  padding: '11px 14px',
  fontSize: '15px',
  border: '1px solid var(--line)',
  borderRadius: 'var(--radius)',
  background: 'var(--paper)',
};
