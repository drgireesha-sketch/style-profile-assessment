// "How this shows up in your work" narrative blocks.
// Keyed as STYLE.MGMT_SCOPE.TONE
// mgmt scope: none | small_team | team | multi_team
// tone: growing (0-9 yrs overall experience) | established (10+ yrs)

export const NARRATIVES = {
  D: {
    none: {
      growing:
        'Right now, your Driver energy likely shows up in how you take ownership of your own tasks — pushing for progress, speaking up with ideas, and not waiting around for permission to act. As you grow, channeling that same drive into bigger, more ambiguous problems will serve you well.',
      established:
        'With your experience, your Driver energy likely shows up as a trusted go-to person — someone who gets handed the hard, ambiguous problems because you\'re known to push them to resolution. Your challenge going forward may be choosing which battles are truly worth your drive.',
    },
    small_team: {
      growing:
        'Leading a small team or project is a natural stage for your Driver energy — you likely set a fast pace and expect the same urgency from others. Watch for moments where slowing down just slightly helps the team keep up without losing momentum.',
      established:
        "With your experience leading teams or projects, your Driver energy likely shows up as clear, confident direction-setting — people know where they stand with you. Your growth edge may be creating more space for others to contribute their own ideas, not just execute yours.",
    },
    team: {
      growing:
        'As a newer people manager, your Driver energy likely pushes your team toward fast results — a real strength when deadlines matter. Building in a bit more patience for how individuals get there, not just whether they get there, will strengthen your team over time.',
      established:
        'As an experienced manager, your Driver energy likely shows up as decisive leadership that teams can rally around, especially under pressure. Continuing to balance that pace with genuine space for your team\'s input will keep that trust strong.',
    },
    multi_team: {
      growing:
        'Stepping into broader leadership, your Driver energy likely shows up as a bias for action — cutting through complexity to move things forward. As your scope grows, resisting the urge to drive every decision yourself will help you scale your impact through others.',
      established:
        'At this level, your Driver energy likely shows up as a clear, results-oriented vision that shapes how multiple teams operate. Your biggest lever now may be less about personal drive and more about instilling that same urgency in the leaders around you.',
    },
  },

  I: {
    none: {
      growing:
        'Right now, your Inspirer energy likely shows up in how easily you connect with teammates and bring positivity to your day-to-day work. As you grow, pairing that natural warmth with more consistent follow-through will help your ideas land as reliably as your enthusiasm does.',
      established:
        'With your experience, your Inspirer energy likely shows up as the person others turn to for encouragement and fresh perspective, even without a formal leadership title. Your challenge going forward may be making sure your follow-through matches the energy you bring at the start.',
    },
    small_team: {
      growing:
        'Leading a small team or project is a natural stage for your Inspirer energy — you likely keep morale high and make the work feel engaging. Watch for moments where the team needs clear structure alongside your enthusiasm, not just momentum.',
      established:
        'With your experience leading teams or projects, your Inspirer energy likely shows up as an ability to rally people around a shared goal with genuine buy-in. Your growth edge may be pairing that inspiration with more disciplined follow-up on the details.',
    },
    team: {
      growing:
        'As a newer people manager, your Inspirer energy likely creates a team environment people enjoy being part of. Building in more structure around accountability and follow-through will help that enthusiasm translate into consistent results.',
      established:
        'As an experienced manager, your Inspirer energy likely shows up as a team culture built on trust and genuine connection. Continuing to balance that warmth with clear expectations will keep performance as strong as morale.',
    },
    multi_team: {
      growing:
        'Stepping into broader leadership, your Inspirer energy likely shows up as an ability to build buy-in across groups quickly. As your scope grows, reinforcing that enthusiasm with clear systems and follow-through will help your influence scale.',
      established:
        'At this level, your Inspirer energy likely shows up as a unifying presence that keeps multiple teams engaged around a shared vision. Your biggest lever now may be ensuring that vision is backed by equally strong execution discipline across the teams you influence.',
    },
  },

  S: {
    none: {
      growing:
        'Right now, your Steadier energy likely shows up in how dependable and easy to work with you are — colleagues know they can count on you. As you grow, finding more moments to voice your own ideas and preferences, not just support others\', will help your contributions stand out.',
      established:
        'With your experience, your Steadier energy likely shows up as a calming, stabilizing presence others rely on, especially during change. Your challenge going forward may be speaking up earlier when you have a concern, rather than waiting until asked.',
    },
    small_team: {
      growing:
        'Leading a small team or project is a natural stage for your Steadier energy — you likely create a calm, supportive environment for the group. Watch for moments where the team needs a faster decision from you, even without full consensus.',
      established:
        'With your experience leading teams or projects, your Steadier energy likely shows up as consistent, trustworthy guidance that keeps the group grounded. Your growth edge may be pushing decisions forward a bit faster when time is limited.',
    },
    team: {
      growing:
        'As a newer people manager, your Steadier energy likely helps your team feel safe and supported. Building more comfort with addressing tension directly, rather than smoothing it over, will strengthen your effectiveness as a manager.',
      established:
        'As an experienced manager, your Steadier energy likely shows up as a team culture of trust, patience, and consistency. Continuing to raise difficult issues proactively, not just reactively, will keep that stability from becoming stagnation.',
    },
    multi_team: {
      growing:
        'Stepping into broader leadership, your Steadier energy likely shows up as a steady hand during uncertainty across teams. As your scope grows, building confidence to make faster calls without full agreement will help you keep pace with the scale of the role.',
      established:
        'At this level, your Steadier energy likely shows up as an anchoring influence that keeps multiple teams aligned and calm under pressure. Your biggest lever now may be balancing that steadiness with a willingness to push for necessary change more assertively.',
    },
  },

  C: {
    none: {
      growing:
        'Right now, your Calibrator energy likely shows up in the care and precision you bring to your own work — colleagues trust the quality of what you deliver. As you grow, trusting your judgment to move forward without needing every detail confirmed will help you build speed alongside accuracy.',
      established:
        'With your experience, your Calibrator energy likely shows up as deep, reliable expertise others turn to for accuracy and sound judgment. Your challenge going forward may be recognizing when your standard of "thorough" is higher than the situation actually requires.',
    },
    small_team: {
      growing:
        'Leading a small team or project is a natural stage for your Calibrator energy — you likely bring rigor and structure that others rely on. Watch for moments where the group needs to move forward with imperfect information rather than waiting for full certainty.',
      established:
        'With your experience leading teams or projects, your Calibrator energy likely shows up as a disciplined, high-standards approach that raises the quality of the whole group\'s work. Your growth edge may be giving the team a bit more room to work through details independently.',
    },
    team: {
      growing:
        'As a newer people manager, your Calibrator energy likely sets a strong standard of quality for your team. Building comfort with delegating without over-specifying every detail will help your team develop their own judgment over time.',
      established:
        'As an experienced manager, your Calibrator energy likely shows up as a team known for accuracy and dependable quality. Continuing to loosen your grip on the finer details, where appropriate, will free up capacity for you and your team alike.',
    },
    multi_team: {
      growing:
        'Stepping into broader leadership, your Calibrator energy likely shows up as a strong emphasis on getting things right across teams. As your scope grows, building trust in others\' judgment, rather than reviewing everything yourself, will help you scale your standards without becoming a bottleneck.',
      established:
        'At this level, your Calibrator energy likely shows up as an organization-wide reputation for rigor and reliability. Your biggest lever now may be empowering the leaders around you to uphold that standard independently, rather than being the sole guardian of it.',
    },
  },
};

export const MGMT_SCOPE_OPTIONS = [
  { value: 'none', label: 'No direct reports' },
  { value: 'small_team', label: 'Leads a small team or project' },
  { value: 'team', label: 'Manages a team' },
  { value: 'multi_team', label: 'Manages multiple teams or a function' },
];

// Pivot point for growing vs. established tone, in years of overall experience.
export const TONE_THRESHOLD_YEARS = 10;
