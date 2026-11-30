// Awards. Prizes are TBD; fill in `prize` strings as sponsors confirm them.
// Track sponsors use the same shape as `sponsors` in media.js (rendered as peelable stickers).

const ph = (n, rotate) => ({ src: `/placeholders/sponsor-0${n}.png`, name: 'Sponsor TBA', note: 'Placeholder', pitch: '', provides: '', width: 96, rotate })

// Everyone who submits gets recognized; track finalists and winners move up from there.
export const tiers = [
  { icon: 'ticket', name: 'Every participant', text: 'A certificate of participation, plus sponsor perks as they are confirmed.' },
  { icon: 'flag', name: 'Track finalist', text: 'The top projects in each track, chosen to present to the judges.' },
  { icon: 'exhibit', name: 'Track winner', text: 'The best project in each track. Track winners compete for the Grand Awards.' },
]

export const tracks = [
  { icon: 'heart', name: 'AI + Medtech', color: '#ff5a7a', text: 'Health, care and wellbeing.', ideas: ['symptom triage', 'clinic wait times', 'med reminders'], sponsors: [ph(2, -6), ph(3, 5)] },
  { icon: 'leaf', name: 'AI + Agtech', color: '#2fb36b', text: 'Food, farming and the land.', ideas: ['crop disease ID', 'smart irrigation', 'food waste'], sponsors: [ph(4, 7), ph(2, -4)] },
  { icon: 'school', name: 'AI + Edtech', color: '#2563ff', text: 'Learning and teaching.', ideas: ['AI tutors', 'study planners', 'accessibility tools'], sponsors: [ph(3, -8), ph(4, 4)] },
  { icon: 'chart', name: 'AI + Fintech', color: '#f0a400', text: 'Money, banking and access.', ideas: ['budget coaches', 'fraud alerts', 'micro-savings'], sponsors: [ph(2, 6), ph(3, -5)] },
]

// Grand Awards: the top three projects from among the track winners.
export const grandNote = 'The top three projects from among the track winners.'

export const special = {
  note: 'Bonus awards picked by our sponsors. Each one is still sealed: they open as sponsors join.',
  // Fill in as confirmed: { name: 'Best Use of X', sponsor: 'Company', prize: '...' }. Empty name = sealed card.
  awards: [
    {
      name: 'Best Use of Graphify',
      sponsor: 'Graphify Labs',
      text: 'Run Graphify on your repo to build a code knowledge graph, so your AI coding agents and your teammates share the same context, with an auto-generated wiki, PR reviews and memory. The Free plan indexes up to 3 repos; use it hosted or connect it to your agent through MCP.',
      prize: 'Graphify Pro for 1 month, for everyone on the winning team',
      links: [
        { label: 'Sign up free', url: 'https://app.graphify.com' },
        { label: 'Open source repo', url: 'https://github.com/Graphify-Labs/graphify' },
      ],
    },
    {
      name: 'Momen Prize',
      sponsor: 'Momen',
      text: 'Build your project with Momen, the AI + no-code app builder. Every participant gets $100 in Momen credit during the hackathon to build with.',
      prize: '$2,000 in Momen credit for each winner',
      links: [{ label: 'momen.app', url: 'https://momen.app/' }],
    },
    {
      name: 'Scrimba Pro',
      sponsor: 'Scrimba',
      text: 'Interactive coding courses for leveling up after the hackathon, from web dev to building with AI.',
      prize: 'Up to 10 one-year Scrimba Pro subscriptions for winners',
      links: [{ label: 'scrimba.com', url: 'https://scrimba.com/' }],
    },
  ],
}
