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

// People: the founding team (holo cards) and the judges. `photo` is a rectangle image (about 4:5) in public/people/;
// until it is set, a "photo soon" placeholder card shows. Judges fill in the same way.
export const people = [
  { group: 'Founding team', slug: 'founders', members: [
    
    { name: 'Aaron Qin', role: 'Co-founder & Technical Operations Lead', photo: '/people/aaron-qin.png', placeholder: '/placeholders/team-aaron-qin.png' },
    { name: 'Miheer Parasnis', role: 'Co-founder & Executive Lead', photo: '/people/miheer-parasnis.png', placeholder: '/placeholders/team-miheer-parasnis.png' },
    { name: 'Jaxson Sprinkles', role: 'Chief of Growth', photo: '/people/jaxson-sprinkles.jpg', placeholder: '/placeholders/team-jaxson-sprinkles.png' },
  ] },
  { group: 'Judges', slug: 'judges', members: [] },
]
