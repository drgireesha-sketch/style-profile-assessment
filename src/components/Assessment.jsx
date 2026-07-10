import { useState, useMemo } from 'react';
import { SCALE } from '../data/questions';
import { shuffledQuestions } from '../utils/scoring';

export default function Assessment({ onComplete }) {
  const questions = useMemo(() => shuffledQuestions(), []);
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState({});

  const current = questions[index];
  const total = questions.length;
  const progress = Math.round((index / total) * 100);

  function selectValue(value) {
    const next = { ...responses, [current.id]: value };
    setResponses(next);

    if (index + 1 < total) {
      setIndex(index + 1);
    } else {
      onComplete(next);
    }
  }

  function goBack() {
    if (index > 0) setIndex(index - 1);
  }

  return (
    <div className="shell">
      <div className="eyebrow">Step 2 of 3 · Question {index + 1} of {total}</div>

      <div
        style={{
          height: '4px',
          background: 'var(--line)',
          borderRadius: '2px',
          marginTop: '14px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'var(--ink)',
            transition: 'width 0.25s ease',
          }}
        />
      </div>

      <div className="card" style={{ padding: 'clamp(24px, 6vw, 40px) clamp(18px, 5vw, 32px)', marginTop: '32px', minHeight: '280px' }}>
        <p
          key={current.id}
          style={{
            fontFamily: 'var(--display)',
            fontSize: 'clamp(19px, 5vw, 24px)',
            lineHeight: 1.35,
            fontWeight: 600,
          }}
        >
          {current.text}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '36px' }}>
          {SCALE.map((opt) => {
            const selected = responses[current.id] === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => selectValue(opt.value)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '14px 18px',
                  textAlign: 'left',
                  border: `1px solid ${selected ? 'var(--ink)' : 'var(--line)'}`,
                  borderRadius: 'var(--radius)',
                  background: selected ? 'var(--line-soft)' : 'transparent',
                  fontSize: '15px',
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: '12px',
                    color: 'var(--ink-soft)',
                    width: '14px',
                  }}
                >
                  {opt.value}
                </span>
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="btn-row">
        <button className="btn-ghost" style={{ padding: '11px 20px', borderRadius: 'var(--radius)' }} onClick={goBack} disabled={index === 0}>
          ← Back
        </button>
      </div>
    </div>
  );
}
