// Awards. Prizes are TBD; fill in `prize` strings as sponsors confirm them.

// Everyone who submits gets recognized; challenge finalists and winners move up from there.
export const tiers = [
  { icon: 'ticket', name: 'Every participant', text: 'A certificate of participation, plus the sponsor perks listed under Resources.' },
  { icon: 'flag', name: 'Challenge finalist', text: 'The top projects in each challenge, chosen to present to the judges.' },
  { icon: 'exhibit', name: 'Challenge winner', text: 'The best project in each challenge. Challenge winners compete for the Grand Awards.' },
]

// Challenges come from our nonprofit partners. Until a partnership is confirmed, a slot shows as a placeholder.
// Fill in as confirmed: { partner: 'Nonprofit name', name: 'Challenge title', text: 'One line on the problem', icon, color, sponsor: '' }
export const tracks = [
  {
    partner: 'Compudopt',
    logo: '/sponsors/compudopt.png',
    url: 'https://www.compudopt.org/',
    name: 'Navigating digital access',
    text: 'Help Houston families find their way to devices, digital literacy programs and ongoing technology support.',
    note: 'Prompt TBD',
    icon: 'partners', color: '#1d7fd1', sponsor: '',
  },
  {
    partner: 'Second Servings of Houston',
    logo: '/sponsors/secondservings.png',
    url: 'https://www.secondservingshouston.org',
    name: 'Donor impact reports',
    text: 'Turn food pickup and delivery data into a clear, shareable monthly impact report for the donors who keep Houston fed.',
    note: 'Prompt TBD',
    icon: 'partners', color: '#1f9d55', sponsor: '',
  },
  { partner: '', name: '', text: '', icon: 'partners', color: '#00a3af', sponsor: '' },
  { partner: '', name: '', text: '', icon: 'partners', color: '#f0a400', sponsor: '' },
]

// Grand Awards: the top three projects from among the challenge winners.
export const grandNote = 'The top three projects from among the challenge winners.'

export const special = {
  note: 'Bonus awards from our sponsors, open to every challenge. More open as sponsors join.',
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
