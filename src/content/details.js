// People. Anything not confirmed says so plainly; replace text as it is confirmed.

// People: the founding team (holo cards) and the judges. `photo` is a rectangle image (about 4:5) in public/people/;
// until it is set, a "photo soon" placeholder card shows. Judges fill in the same way.
export const people = [
  { group: 'Founding team', slug: 'founders', members: [
    
    { name: 'Aaron Qin', role: 'Co-founder & Technical Operations Lead', photo: '/people/aaron-qin.webp', placeholder: '/placeholders/team-aaron-qin.png' },
    { name: 'Miheer Parasnis', role: 'Co-founder & Executive Lead', photo: '/people/miheer-parasnis.webp', placeholder: '/placeholders/team-miheer-parasnis.png' },
    { name: 'Jaxson Sprinkles', role: 'Chief of Growth', photo: '/people/jaxson-sprinkles.jpg', placeholder: '/placeholders/team-jaxson-sprinkles.png' },
  ] },
  // Judges show as initials cards. role / org / url are optional; add them only once the judge confirms.
  { group: 'Judges', slug: 'judges', members: [
    { name: 'Maria Christina Karakou', initials: 'MK', role: 'Founder & Head of Growth', org: 'Rafion', url: 'https://www.linkedin.com/in/maria-christina-karakou-354b2038b/' },
    { name: 'Goutham Ronanki', initials: 'GR', role: 'First engineer', org: 'Koov', url: 'https://www.linkedin.com/in/goutham-ronanki/' },
    { name: 'Avighna Daruka', initials: 'AD', url: 'https://www.linkedin.com/in/avighnadaruka/' },
    { name: 'Pratham Karia', initials: 'PK', url: 'https://www.linkedin.com/in/pratham-karia-8b46b1452/' },
    { name: 'Maneesh Venamanneni', initials: 'MV' },
  ] },
]
