// Sponsor perks and keynote speakers.

// Sponsor perks every participant can claim. (Winner prizes live in awards.js.)
export const perks = [
  { sponsor: 'Momen', logo: '/sponsors/momen.png', color: '#1f8bff', what: '$100 in Momen credit', how: 'Issued to every participant during the hackathon.', url: 'https://momen.app/' },
  { sponsor: 'Graphify', logo: '/sponsors/graphify.png', color: '#2f9e5b', what: 'Graphify Free plan', how: 'Index up to 3 repos for your AI coding agent. Need more? Ask us.', url: 'https://app.graphify.com' },
  { sponsor: 'Fulminare', logo: '/sponsors/fulminare.png', color: '#3a342e', what: 'Free Fulminare access', how: 'Free during the hackathon. Sign-up link and code are shared at the kickoff.', url: 'https://fulmina.re/' },
  { sponsor: 'Interview Cake', logo: '/sponsors/interviewcake.png', color: '#3fa9d4', what: '7 days of full course access', how: 'Coding interview prep, about $50 in value. Licenses for up to 50 participants.', url: 'https://www.interviewcake.com' },
  { sponsor: 'Tin Computer', logo: '/sponsors/tin.png', color: '#8a7f6a', what: '$299 Tin Growth credit', how: 'One month of Tin Growth for each eligible team, up to 100 teams.', url: 'https://tin.computer' },
]

// Keynote speakers. photo: drop a file into public/people/ and set the path ('' shows initials).
export const speakers = [
  {
    name: 'Yaokai Jiang',
    role: 'Founder & CEO, Momen',
    talk: 'Opening keynote + workshop: building AI-powered apps with AI + no-code',
    url: 'https://www.linkedin.com/in/yaokai-jiang-21894924',
    photo: '/people/yaokai-jiang.png',
  },
]
