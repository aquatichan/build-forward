// Judging: deliverables + criteria. Set `status` to 'final' once the wording is confirmed.
export const judging = {
  status: 'draft', // 'draft' | 'final'
  note: 'Draft. The final judging criteria are announced at kickoff.',
  deadlineId: 'submit', // timeline id of the submission deadline

  // Pitch videos for the carousel. Paste YouTube links; the thumbnail comes from YouTube automatically.
  //   { title: 'Project', sub: 'one-line description', url: 'https://www.youtube.com/watch?v=VIDEO_ID' }
  pitchVideos: [
    { title: 'Thermyx', sub: 'Congressional App Challenge 2026', url: 'https://www.youtube.com/watch?v=C0UxrPtbHs4' },
    { title: 'Septris', sub: 'A safety-aware sepsis review queue', url: 'https://www.youtube.com/watch?v=ciKFnPILQAw' },
    { title: 'TerraGauge', sub: 'Mapping Houston’s sinking ground with NASA NISAR', url: 'https://www.youtube.com/watch?v=_k-bUWfgEVw' },
    { title: 'Upright', sub: 'Smartphone-native fall-risk screening for elders', url: 'https://www.youtube.com/watch?v=iE62D6TavqY' },
    { title: 'flŭd', sub: 'When the road home floods', url: 'https://www.youtube.com/watch?v=z2CMZzrwJE4' },
    { title: 'BayouBridge', sub: 'Houston’s disaster-recovery autopilot', url: 'https://www.youtube.com/watch?v=E8nzSnValsY' },
  ],

  // Path to launch: what a team checks off when it plans how its project would really be used.
  launchNeeds: [
    { id: 'money', label: 'Money', hint: 'Hosting, hardware, licenses: what it costs to run for a year' },
    { id: 'devices', label: 'Devices & hardware', hint: 'Phones, laptops, sensors, kiosks' },
    { id: 'people', label: 'People & training', hint: 'Who runs it day to day, and how they learn it' },
    { id: 'data', label: 'Data & privacy', hint: 'What you collect, where it lives, who can see it' },
    { id: 'permission', label: 'Permissions', hint: 'Approvals from the nonprofit, school or city' },
    { id: 'upkeep', label: 'Maintenance', hint: 'Who fixes it when it breaks next year' },
    { id: 'partners', label: 'Partners', hint: 'Organizations that would help it spread' },
  ],

  // What judges look for. No points: each project is judged on how well it does all of these together.
  criteria: [
    {
      icon: 'ideate', name: 'Solves the problem',
      q: 'Does it actually fix the problem the nonprofit has?',
      strong: 'The team can point to the person with the problem and show how their day gets better.',
      asks: ['Who did you talk to?', 'What changes for them on day one?', 'What did you leave out, and why?'],
    },
    {
      icon: 'code', name: 'Technical depth',
      q: 'Is it really built, and does the team understand it?',
      strong: 'The core flow works live, and anyone on the team can explain how the parts fit together.',
      asks: ['What was the hardest part to build?', 'What happens if this input is wrong?', 'Where would it break at scale?'],
    },
    {
      icon: 'build', name: 'Practicality',
      q: 'Would people use this in real life?',
      strong: 'It fits how people already work, on devices they already have, without a manual.',
      asks: ['Why would someone pick this over what they do now?', 'What does it need from users?'],
    },
    {
      icon: 'flag', name: 'Implementability',
      q: 'Is there a believable path from demo to launch?',
      strong: 'A short, honest plan: cost, people, data and permissions, and who owns it next year.',
      asks: ['What would it cost to run?', 'Who keeps it going after you?', 'What is the first real pilot?'],
    },
    {
      icon: 'heart', name: 'Design & usability',
      q: 'Can someone new use it without help?',
      strong: 'Clear, readable and accessible: big targets, good contrast, plain words.',
      asks: ['Did you watch someone use it?', 'What did they get stuck on?'],
    },
    {
      icon: 'share', name: 'Pitch',
      q: 'Can you tell the story in two minutes?',
      strong: 'Problem, solution, proof and impact, in that order, on time.',
      asks: ['What is the one thing we should remember?', 'What would you build next?'],
    },
  ],
}
