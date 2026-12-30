// Student resources, keynote speakers, and programs.

// Sponsor perks every participant can claim. (Winner prizes live in awards.js; public tools in library.js.)
export const perks = [
  { sponsor: 'Momen', logo: '/sponsors/momen.png', color: '#1f8bff', what: '$100 in Momen credit', how: 'Issued to every participant during the hackathon.', url: 'https://momen.app/' },
  { sponsor: 'Graphify', logo: '/sponsors/graphify.png', color: '#2f9e5b', what: 'Graphify Free plan', how: 'Index up to 3 repos for your AI coding agent. Need more? Ask us.', url: 'https://app.graphify.com' },
  { sponsor: 'Fulminare', logo: '/sponsors/fulminare.png', color: '#3a342e', what: 'Free Fulminare access', how: 'Free during the hackathon. Sign-up link and code are shared at the kickoff.', url: 'https://fulmina.re/' },
  { sponsor: 'Interview Cake', logo: '/sponsors/interviewcake.png', color: '#3fa9d4', what: '7 days of full course access', how: 'Coding interview prep, about $50 in value. Licenses for up to 50 participants.', url: 'https://www.interviewcake.com' },
  { sponsor: 'Tin Computer', logo: '/sponsors/tin.png', color: '#8a7f6a', what: '$299 Tin Growth credit', how: 'One month of Tin Growth for each eligible team, up to 100 teams. Claims open after the event, and eligible teams are emailed.', url: 'https://tin.computer' },
  { sponsor: 'Boot.dev', logo: '/sponsors/bootdev.png', color: '#1f5fae', what: 'Monthly Boot.dev codes', how: 'Codes for participants to learn backend development. Details are shared at the kickoff.', url: 'https://www.boot.dev' },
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

// Programs & future events. `status`: 'now' | 'next' | 'later'. Each gets its own card (and #anchor).
export const programs = [
  {
    id: 'challenge',
    status: 'now',
    name: 'Build Forward Challenge 2026–27',
    when: 'Jan 24 – Apr 11, 2027',
    months: [0, 3], // first and last month of 2027 (0 = January), lit on the card's year strip
    text: 'Our first challenge: build a solution to a nonprofit partner’s challenge in about two months, then pitch the finalists live.',
    href: '#how',
    cta: 'How it works',
  },
  {
    id: 'fellowship',
    status: 'next',
    name: 'Launch Fellowship',
    when: 'Jun 12 – Aug 14, 2027',
    months: [5, 7],
    text: 'The Build Forward Launch Fellowship is a free, online summer tech fellowship (June 12 to August 14, 2027) where winning teams meet weekly with a mentor to turn their project into a real product for a nonprofit.',
  },
  {
    id: 'showcase',
    status: 'next',
    name: 'Impact Showcase',
    when: 'Aug 14, 2027',
    months: [7, 7],
    text: 'Fellowship teams present what they built and the impact it had. Open to everyone to watch.',
  },
  {
    id: 'global',
    status: 'later',
    name: 'Build Forward Global',
    when: 'Date TBA',
    text: 'Our first worldwide event, with students building on every continent. Sign up for updates to hear first.',
  },
]
