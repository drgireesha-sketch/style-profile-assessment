// "Working with other styles" matrix.
// Keyed as PRIMARY.TARGET -> { dos: [], donts: [] }
// Only covers interacting with the *other* three styles (not your own).

export const INTERACTIONS = {
  D: {
    I: {
      dos: [
        'Give them space to think out loud before expecting a decision',
        'Acknowledge their ideas before redirecting to action',
      ],
      donts: [
        "Don't cut them off mid-conversation — it can read as dismissive",
        "Don't skip the relationship-building small talk entirely",
      ],
    },
    S: {
      dos: [
        'Slow your pace slightly and give them time to process',
        'Explain the "why," not just the "what" — it builds their buy-in',
      ],
      donts: [
        "Don't push for instant decisions — it can feel like pressure",
        "Don't mistake their calm for lack of urgency or care",
      ],
    },
    C: {
      dos: [
        'Come prepared with data or reasoning, not just instructions',
        'Give them time to review before expecting sign-off',
      ],
      donts: [
        "Don't rush their process — it can compromise the quality you need",
        "Don't take their questions as pushback — they're building confidence in the plan",
      ],
    },
  },
  I: {
    D: {
      dos: [
        'Get to the point quickly — lead with the outcome, not the story',
        "Match their pace when they're focused on results",
      ],
      donts: [
        "Don't over-explain or add unnecessary detail to a simple ask",
        "Don't take their directness personally — it's not about you",
      ],
    },
    S: {
      dos: [
        'Give them one-on-one time, not just group energy',
        'Follow through consistently — it builds their trust in you',
      ],
      donts: [
        "Don't overwhelm them with too much enthusiasm at once",
        "Don't assume silence means agreement — check in directly",
      ],
    },
    C: {
      dos: [
        'Back your ideas with specifics, not just energy',
        'Give them space to think before expecting an answer',
      ],
      donts: [
        "Don't take their skepticism as a lack of interest",
        "Don't skip the details — they matter more to this person than you'd expect",
      ],
    },
  },
  S: {
    D: {
      dos: [
        "Get to your point early — don't bury the ask",
        'Speak up with your view, even if it feels like friction',
      ],
      donts: [
        "Don't wait to be asked — offer your input proactively",
        "Don't assume their pace means they don't value your input",
      ],
    },
    I: {
      dos: [
        'Match some of their energy, even briefly, to build rapport',
        'Give verbal feedback often — they read into silence',
      ],
      donts: [
        "Don't withdraw if the conversation feels fast-moving",
        "Don't assume they'll notice your effort without you saying so",
      ],
    },
    C: {
      dos: [
        "Bring structure to the conversation — they'll appreciate it",
        'Be patient with their need to verify details',
      ],
      donts: [
        "Don't take their precision as criticism of your work",
        "Don't smooth over disagreements — raise them directly, they'd rather know",
      ],
    },
  },
  C: {
    D: {
      dos: [
        'Lead with your conclusion, then offer detail if asked',
        'Flag risks clearly and concisely, not exhaustively',
      ],
      donts: [
        "Don't present every caveat upfront — it can read as hesitation",
        "Don't take their quick decisions as carelessness",
      ],
    },
    I: {
      dos: [
        'Engage with some warmth before diving into specifics',
        'Translate your detail into what it means for the bigger picture',
      ],
      donts: [
        "Don't lead with every flaw or risk — it can feel deflating",
        "Don't assume their optimism means they haven't thought it through",
      ],
    },
    S: {
      dos: [
        'Give them time to absorb detailed information',
        'Reassure them that changes are well thought-through',
      ],
      donts: [
        "Don't overwhelm them with too much data at once",
        "Don't rush their need to feel settled before moving ahead",
      ],
    },
  },
};

export const BLEND_INTERACTION_NOTE =
  'The interaction recommendations below are based on your dominant style. Since your profile shows a blend, you may notice some of these patterns show up a little differently for you.';
