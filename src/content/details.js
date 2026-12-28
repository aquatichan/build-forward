// People. Anything not confirmed says so plainly; replace text as it is confirmed.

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
