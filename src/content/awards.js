// Awards. Prizes are TBD; fill in `prize` strings as sponsors confirm them.
// Track sponsors: set `sponsor` to a name once a track has one ('' shows 'Track sponsor TBA').

// Everyone who submits gets recognized; track finalists and winners move up from there.
export const tiers = [
  { icon: 'ticket', name: 'Every participant', text: 'A certificate of participation, plus the sponsor perks listed under Resources.' },
  { icon: 'flag', name: 'Track finalist', text: 'The top projects in each track, chosen to present to the judges.' },
  { icon: 'exhibit', name: 'Track winner', text: 'The best project in each track. Track winners compete for the Grand Awards.' },
]

export const tracks = [
  { icon: 'heart', name: 'AI + Medtech', color: '#ff5a7a', text: 'Health, care and wellbeing.', ideas: ['symptom triage', 'clinic wait times', 'med reminders'], sponsor: '' },
  { icon: 'leaf', name: 'AI + Agtech', color: '#2fb36b', text: 'Food, farming and the land.', ideas: ['crop disease ID', 'smart irrigation', 'food waste'], sponsor: '' },
  { icon: 'school', name: 'AI + Edtech', color: '#2563ff', text: 'Learning and teaching.', ideas: ['AI tutors', 'study planners', 'accessibility tools'], sponsor: '' },
  { icon: 'chart', name: 'AI + Fintech', color: '#f0a400', text: 'Money, banking and access.', ideas: ['budget coaches', 'fraud alerts', 'micro-savings'], sponsor: '' },
]

// Grand Awards: the top three projects from among the track winners.
export const grandNote = 'The top three projects from among the track winners.'

export const special = {
  note: 'Bonus awards from our sponsors, judged across all four tracks. More open as sponsors join.',
  // { name, sponsor, logo, color, text (what wins it), prize, link }. Company details live on the sponsor sticker.
  awards: [
    {
      name: 'Best Use of Graphify',
      sponsor: 'Graphify Labs',
      logo: '/sponsors/graphify.png',
      color: '#2f9e5b',
      text: 'The project that makes the smartest use of a Graphify code knowledge graph with its AI coding agent.',
      prize: 'Graphify Pro for 1 month, for everyone on the winning team',
      link: { label: 'graphify.com', url: 'https://app.graphify.com' },
    },
    {
      name: 'Momen Prize',
      sponsor: 'Momen',
      logo: '/sponsors/momen.png',
      color: '#1f8bff',
      text: 'For winning projects built with Momen, the AI + no-code app builder.',
      prize: '$2,000 in Momen credit for each winner',
      link: { label: 'momen.app', url: 'https://momen.app/' },
    },
    {
      name: 'Scrimba Pro',
      sponsor: 'Scrimba',
      logo: '/sponsors/scrimba.png',
      color: '#6a4cff',
      text: 'A year of interactive coding courses to keep leveling up after the hackathon.',
      prize: 'Up to 10 one-year Scrimba Pro subscriptions for winners',
      link: { label: 'scrimba.com', url: 'https://scrimba.com/' },
    },
  ],
}
