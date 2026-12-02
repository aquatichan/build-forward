// Details & people. Anything not confirmed says so plainly; replace text as it is confirmed.
export const facts = [
  { icon: 'calendar', title: 'The competition', text: 'A student-led build challenge where teams tackle real problems from nonprofit partners.' },
  { icon: 'users', title: 'Who can participate', text: 'High school students anywhere in the world. Full eligibility and team-size rules posting soon.' },
  { icon: 'flag', title: 'The format', text: 'Online and team-based. The build period runs from Jan 25 to Mar 27, 2027.' },
]

// Rules: topics shown as a rulebook preview. Set `text` on each as the official wording is finalized.
export const rules = {
  status: 'Coming soon',
  note: 'The official rulebook is published before registration opens on Jan 4, 2027.',
  topics: [
    { icon: 'users', title: 'Eligibility', text: '' },
    { icon: 'partners', title: 'Team size', text: '' },
    { icon: 'code', title: 'Original work', text: '' },
    { icon: 'spark', title: 'Using AI tools', text: '' },
    { icon: 'flag', title: 'Submissions', text: '' },
    { icon: 'exhibit', title: 'Judging & fairness', text: '' },
  ],
}

// People: three groups, each a carousel in the people section. `members` fills in as people are confirmed:
//   { name: 'Full Name', role: 'Title / school', photo: '/people/full-name.jpg' }
// While a group is empty its carousel shows labeled placeholder frames (no faces).
// `slug` picks the placeholder art (public/placeholders/people-<slug>-1..5.jpg).
export const people = [
  { group: 'Founding team', slug: 'founders', members: [
    { name: 'Aaron Qin', role: 'Co-founder & Executive Lead', photo: '' },
    { name: 'Miheer Parasnis', role: 'Co-founder & Technical Operations Lead', photo: '' },
    { name: 'Jaxson Sprinkles', role: 'Chief of Growth', photo: '' },
  ] },
  { group: 'Judges', slug: 'judges', members: [] },
]
