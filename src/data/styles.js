// Core style identity: names, colors, and the "aha" descriptions.
// Kept separate from narrative/interaction content so each stays single-sourced.

export const STYLES = {
  D: {
    key: 'D',
    name: 'Driver',
    color: '#B23A48',
    essence: "You're energized by action and results.",
    description:
      "You move quickly, make decisions with confidence, and prefer to push forward rather than wait for perfect conditions. When there's a problem to solve, you're often the one who takes the first step.",
    comesNaturally:
      'Decisiveness, taking ownership, staying focused under pressure, driving things to completion.',
    worthNoting:
      "Your pace can sometimes outrun others' — pausing to bring people along, especially when a decision affects them, can make your results land even better.",
  },
  I: {
    key: 'I',
    name: 'Inspirer',
    color: '#D99B2B',
    essence: 'You bring energy and connection to everything you do.',
    description:
      "You're comfortable in the spotlight, quick to build rapport, and naturally optimistic — people tend to feel at ease around you. You lead through enthusiasm as much as through ideas.",
    comesNaturally:
      'Building relationships quickly, energizing a room, generating enthusiasm for new ideas, keeping morale up.',
    worthNoting:
      'Your enthusiasm can sometimes move faster than the details — pairing your energy with a bit more structure or follow-through can turn great ideas into lasting results.',
  },
  S: {
    key: 'S',
    name: 'Steadier',
    color: '#2F7D6B',
    essence: 'You bring calm, consistency, and dependability wherever you go.',
    description:
      "You value steady progress over quick wins, and you're often the person others turn to when they need a patient ear or a reliable hand. You prefer collaboration over confrontation.",
    comesNaturally:
      'Reliability, patience, listening well, creating a stable and supportive environment for others.',
    worthNoting:
      'Your preference for harmony can sometimes hold you back from raising a concern early — speaking up sooner, even when it\'s uncomfortable, can prevent bigger issues later.',
  },
  C: {
    key: 'C',
    name: 'Calibrator',
    color: '#35547C',
    essence: 'You bring precision, structure, and rigor to your work.',
    description:
      'You value accuracy over speed, prefer to understand the "why" behind a decision, and take pride in getting the details right. Your careful approach is often what others rely on to catch what they missed.',
    comesNaturally:
      'Attention to detail, high standards, sound judgment based on evidence, thorough and dependable work.',
    worthNoting:
      'Your desire for accuracy can sometimes slow momentum — knowing when "good enough" is genuinely good enough can help you move faster without losing quality.',
  },
};

export const STYLE_ORDER = ['D', 'I', 'S', 'C'];

// Blend connector sentences: shown after the primary style's description
// whenever the top two scores are within the tie-break threshold.
// Keyed as "PRIMARY_SECONDARY".
export const BLEND_CONNECTORS = {
  D_I: "Alongside your Driver energy, you also bring a strong Inspirer streak — meaning you don't just push for results, you bring people along with enthusiasm while you do it.",
  D_S: 'Alongside your Driver energy, you also bring a grounded Steadier streak — meaning your drive is balanced by patience, so you push forward without losing your composure.',
  D_C: 'Alongside your Driver energy, you also bring a precise Calibrator streak — meaning you move fast, but you back your decisions with attention to detail and accuracy.',

  I_D: "Alongside your Inspirer energy, you also bring a decisive Driver streak — meaning you don't just build enthusiasm, you turn it into action and results.",
  I_S: 'Alongside your Inspirer energy, you also bring a steady Steadier streak — meaning your warmth comes with genuine patience and reliability, not just charm.',
  I_C: 'Alongside your Inspirer energy, you also bring a thoughtful Calibrator streak — meaning your enthusiasm is grounded by attention to detail and accuracy.',

  S_D: "Alongside your Steadier calm, you also bring a decisive Driver streak — meaning your patience doesn't hold you back from taking action when it's needed.",
  S_I: 'Alongside your Steadier calm, you also bring a warm Inspirer streak — meaning your reliability comes with genuine people-energy and connection.',
  S_C: 'Alongside your Steadier calm, you also bring a precise Calibrator streak — meaning your patience is matched by a careful, detail-focused approach to getting things right.',

  C_D: "Alongside your Calibrator precision, you also bring a decisive Driver streak — meaning your careful approach doesn't slow you down when quick action is needed.",
  C_I: 'Alongside your Calibrator precision, you also bring a warm Inspirer streak — meaning your attention to detail comes with genuine people-energy and connection.',
  C_S: 'Alongside your Calibrator precision, you also bring a grounded Steadier streak — meaning your rigor is paired with patience and consistency, not just accuracy.',
};

// Tie-break threshold: if the gap between the top two trait scores (in
// percentage points) is at or below this value, the result is a blend.
export const BLEND_THRESHOLD = 8;
