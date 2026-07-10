import { QUESTIONS } from '../data/questions';
import { STYLE_ORDER, BLEND_THRESHOLD } from '../data/styles';
import { TONE_THRESHOLD_YEARS } from '../data/narratives';

// responses: { [questionId]: 1-4 }
// Returns { D: pct, I: pct, S: pct, C: pct } each 0-100, rounded.
export function computeScores(responses) {
  const raw = { D: 0, I: 0, S: 0, C: 0 };
  QUESTIONS.forEach((q) => {
    const v = responses[q.id] || 0;
    raw[q.trait] += v;
  });
  // Each trait has 10 items, scale 1-4 => range 10-40.
  const scores = {};
  STYLE_ORDER.forEach((k) => {
    const pct = ((raw[k] - 10) / (40 - 10)) * 100;
    scores[k] = Math.round(Math.max(0, Math.min(100, pct)));
  });
  return scores;
}

// Returns { primary, secondary|null, isBlend }
export function resolveStyle(scores) {
  const ranked = STYLE_ORDER
    .map((k) => ({ key: k, score: scores[k] }))
    .sort((a, b) => b.score - a.score);

  const [top, second] = ranked;
  const gap = top.score - second.score;
  const isBlend = gap <= BLEND_THRESHOLD;

  return {
    primary: top.key,
    secondary: isBlend ? second.key : null,
    isBlend,
    ranked,
  };
}

export function resolveTone(overallYears) {
  return overallYears >= TONE_THRESHOLD_YEARS ? 'established' : 'growing';
}

// Fisher-Yates shuffle, used once per assessment session to randomize
// question display order without touching the source item bank.
export function shuffledQuestions() {
  const arr = [...QUESTIONS];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
