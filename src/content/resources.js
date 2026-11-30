// Student resources, keynote speakers, and programs.

export const resources = [
  {
    name: 'JetBrains Student Pack',
    by: 'JetBrains',
    text: 'Free access to JetBrains IDEs (IntelliJ IDEA, PyCharm, WebStorm and more) plus AI tools, for as long as you are a student.',
    cta: 'Get the Student Pack',
    url: 'https://www.jetbrains.com/academy/student-pack/',
    color: '#ff2d7a',
  },
  {
    name: 'Momen credits + workshop',
    by: 'Momen',
    text: '$100 in Momen credit for every participant, issued during the hackathon, plus a pre-build workshop on building an AI-powered app with AI + no-code.',
    cta: 'Visit Momen',
    url: 'https://momen.app/',
    color: '#1f8bff',
  },
  {
    name: 'Graphify Free plan',
    by: 'Graphify Labs',
    text: 'Index up to 3 repos into a code knowledge graph your AI coding agent and teammates share. Hosted or through MCP.',
    cta: 'Start free',
    url: 'https://app.graphify.com',
    color: '#2f9e5b',
  },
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
    when: 'Feb 6 – Apr 11, 2027',
    text: 'Our first challenge: build an AI project in one of four tracks over seven weeks, then pitch the finalists live.',
    href: '#how',
    cta: 'How it works',
  },
  {
    id: 'fellowship',
    status: 'next',
    name: 'Summer Fellowship',
    when: 'Jun 12 – Aug 14, 2027',
    text: 'Top teams are invited to keep building over the summer with weekly mentor meetings, from prototype to something real.',
  },
  {
    id: 'showcase',
    status: 'next',
    name: 'Impact Showcase',
    when: 'Aug 14, 2027',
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
