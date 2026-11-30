// Single source of truth for event-level facts and launch flags.
// status: 'confirmed' | 'tba'. Sections hide or soften themselves from these values.

export const event = {
  name: 'Build Forward',
  coordinates: '29.7604° N, 95.3698° W',

  // Primary call to action. Flip `phase` to 'register' once registration opens.

  phase: 'updates', // 'updates' | 'register'
  links: {
    updates: 'https://forms.gle/Nx5rsk1n7c7dXwFP7',
    register: '', // Registration URL (not yet available)
    bringSchool: '', // "Bring your school" form (user to provide)
    contactEmail: '', // user to provide
  },

  socials: [
    { name: 'Discord', url: 'https://discord.gg/9dDe5D9A4X' },
    { name: 'Instagram', url: 'https://www.instagram.com/build_forwardorg/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@buildforwardorg' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/buildforwardorg/' },
  ],

  // ISO dates when confirmed (e.g. '2026-01-12'); null renders "DATE TBA".
  timeline: [
    { id: 'kickoff', label: 'Kickoff', date: null, status: 'tba' },
    { id: 'build', label: 'Build', date: null, status: 'tba' },
    { id: 'submit', label: 'Submit', date: null, status: 'tba' },
    { id: 'showcase', label: 'Showcase', date: null, status: 'tba' },
  ],

  sections: {
    stories: { visible: true },
    dates: { visible: true },
    projects: { visible: true },
    schools: { visible: true },
    judging: { visible: true, status: 'tba' },
    prizes: { visible: true, status: 'tba' },
    people: { visible: true },
  },
}

export function primaryCta() {
  const registering = event.phase === 'register'
  return {
    label: registering ? 'Register' : 'Get updates',
    href: registering ? event.links.register : event.links.updates,
  }
}
