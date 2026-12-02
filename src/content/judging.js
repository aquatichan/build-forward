// Judging: example pitches + criteria.
export const judging = {
  deadlineId: 'submit', // timeline id of the submission deadline

  // Example pitches, listed as links.
  //   { title: 'Project', sub: 'one-line description', url: 'https://www.youtube.com/watch?v=VIDEO_ID' }
  pitchVideos: [
    { title: 'Thermyx', sub: 'Congressional App Challenge 2026', url: 'https://www.youtube.com/watch?v=C0UxrPtbHs4' },
    { title: 'Septris', sub: 'A safety-aware sepsis review queue', url: 'https://www.youtube.com/watch?v=ciKFnPILQAw' },
    { title: 'TerraGauge', sub: 'Mapping Houston’s sinking ground with NASA NISAR', url: 'https://www.youtube.com/watch?v=_k-bUWfgEVw' },
    { title: 'Upright', sub: 'Smartphone-native fall-risk screening for elders', url: 'https://www.youtube.com/watch?v=iE62D6TavqY' },
    { title: 'flŭd', sub: 'When the road home floods', url: 'https://www.youtube.com/watch?v=z2CMZzrwJE4' },
    { title: 'BayouBridge', sub: 'Houston’s disaster-recovery autopilot', url: 'https://www.youtube.com/watch?v=E8nzSnValsY' },
  ],

  // What judges look for. No points: each project is judged on how well it does all of these together.
  criteria: [
    {
      name: 'Solves the problem',
      q: 'Does it actually fix the problem the nonprofit has?',
      strong: 'The team can point to the person with the problem and show how their day gets better.',
    },
    {
      name: 'Technical depth',
      q: 'Is it really built, and does the team understand it?',
      strong: 'The core flow works live, and anyone on the team can explain how the parts fit together.',
    },
    {
      name: 'Practicality',
      q: 'Would people use this in real life?',
      strong: 'It fits how people already work, on devices they already have, without a manual.',
    },
    {
      name: 'Implementability',
      q: 'Is there a believable path from demo to launch?',
      strong: 'A short, honest plan: cost, people, data and permissions, and who owns it next year.',
    },
    {
      name: 'Design & usability',
      q: 'Can someone new use it without help?',
      strong: 'Clear, readable and accessible: big targets, good contrast, plain words.',
    },
    {
      name: 'Pitch',
      q: 'Can you tell the story in two minutes?',
      strong: 'Problem, solution, proof and impact, in that order, on time.',
    },
  ],
}
