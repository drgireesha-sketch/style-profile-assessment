// Single source of truth for the assessment item bank.
// Each item is tagged with its trait for scoring; display order is randomized
// at render time in Assessment.jsx, never here.

export const QUESTIONS = [
  // Driver (D)
  { id: 'D1', trait: 'D', text: 'I make decisions quickly, even with incomplete information.' },
  { id: 'D2', trait: 'D', text: 'I prefer to take charge when a task needs direction.' },
  { id: 'D3', trait: 'D', text: 'I focus on getting results, even if it means bending the usual process.' },
  { id: 'D4', trait: 'D', text: 'I speak up directly when I disagree with something.' },
  { id: 'D5', trait: 'D', text: 'I enjoy taking on challenges that others might avoid.' },
  { id: 'D6', trait: 'D', text: 'I push forward on tasks without waiting for others to confirm.' },
  { id: 'D7', trait: 'D', text: 'I set high goals for myself and expect quick progress.' },
  { id: 'D8', trait: 'D', text: 'I get impatient with slow-moving discussions or processes.' },
  { id: 'D9', trait: 'D', text: 'I like being given the freedom to solve problems my own way.' },
  { id: 'D10', trait: 'D', text: 'I stay focused on the end goal, even under pressure.' },

  // Inspirer (I)
  { id: 'I1', trait: 'I', text: 'I enjoy meeting and talking to new people.' },
  { id: 'I2', trait: 'I', text: 'I find it easy to get others excited about an idea.' },
  { id: 'I3', trait: 'I', text: 'I prefer working with people over working alone.' },
  { id: 'I4', trait: 'I', text: 'I express my thoughts and feelings openly.' },
  { id: 'I5', trait: 'I', text: 'I like to keep the mood light, even during serious tasks.' },
  { id: 'I6', trait: 'I', text: 'I naturally take the lead in starting conversations.' },
  { id: 'I7', trait: 'I', text: 'I enjoy being part of a lively, high-energy environment.' },
  { id: 'I8', trait: 'I', text: 'I tend to trust people quickly.' },
  { id: 'I9', trait: 'I', text: "I like to celebrate wins with the people around me." },
  { id: 'I10', trait: 'I', text: "I find it easy to build rapport with people I've just met." },

  // Steadier (S)
  { id: 'S1', trait: 'S', text: 'I prefer steady, predictable routines over frequent change.' },
  { id: 'S2', trait: 'S', text: 'I stay calm even when things around me get stressful.' },
  { id: 'S3', trait: 'S', text: 'I like to think things through before speaking up.' },
  { id: 'S4', trait: 'S', text: 'I am patient with people who need more time to understand something.' },
  { id: 'S5', trait: 'S', text: 'I prefer to support others rather than lead from the front.' },
  { id: 'S6', trait: 'S', text: 'I value long-term working relationships over quick wins.' },
  { id: 'S7', trait: 'S', text: "I try to keep the peace when there's disagreement in a group." },
  { id: 'S8', trait: 'S', text: 'I like knowing what to expect before I begin a task.' },
  { id: 'S9', trait: 'S', text: 'I am comfortable doing the same task consistently and reliably.' },
  { id: 'S10', trait: 'S', text: 'I take time to make sure everyone is comfortable with a decision before moving ahead.' },

  // Calibrator (C)
  { id: 'C1', trait: 'C', text: 'I pay close attention to detail in my work.' },
  { id: 'C2', trait: 'C', text: 'I prefer to follow a clear process rather than improvise.' },
  { id: 'C3', trait: 'C', text: 'I double-check my work before considering it complete.' },
  { id: 'C4', trait: 'C', text: 'I like having data or evidence before making a decision.' },
  { id: 'C5', trait: 'C', text: 'I set high standards for accuracy in what I do.' },
  { id: 'C6', trait: 'C', text: 'I prefer to plan carefully rather than act on instinct.' },
  { id: 'C7', trait: 'C', text: 'I notice small errors that others might overlook.' },
  { id: 'C8', trait: 'C', text: "I feel uncomfortable submitting work I haven't thoroughly reviewed." },
  { id: 'C9', trait: 'C', text: 'I like to understand the reasoning behind a rule before following it.' },
  { id: 'C10', trait: 'C', text: 'I prefer clear, well-defined expectations over vague instructions.' },
];

// 4-point, no-neutral response scale used for every item.
export const SCALE = [
  { value: 1, label: 'Rarely like me' },
  { value: 2, label: 'Sometimes like me' },
  { value: 3, label: 'Usually like me' },
  { value: 4, label: 'Strongly like me' },
];
