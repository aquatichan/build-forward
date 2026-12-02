// Single source of truth for event-level facts and launch flags.

export const event = {
  name: 'Build Forward',
  coordinates: '29.7604° N, 95.3698° W',

  // Primary call to action. Flip `phase` to 'register' once registration opens.

  phase: 'updates', // 'updates' | 'register'
  links: {
    updates: 'https://forms.gle/Nx5rsk1n7c7dXwFP7',
    updatesEmbed: 'https://docs.google.com/forms/d/e/1FAIpQLSdLrt5_BAXIef4IEUM8WRrnkK8PxMyBxQ-gn8gVWSlKAJu9cw/viewform?embedded=true',
    register: '', // Registration URL (not yet available)
    devpost: '', // Devpost hackathon page (paste the URL once it is created)
    bringSchool: '', // "Bring your school" form (user to provide)
    contactEmails: ['aaronhanqin@gmail.com', 'miheerparasnis@gmail.com', 'sprinklesjaxson@gmail.com'],
  },

  socials: [
    { id: 'discord', name: 'Discord', handle: 'Join the server', url: 'https://discord.gg/9dDe5D9A4X', color: '#5865f2' },
    { id: 'instagram', name: 'Instagram', handle: '@build_forwardorg', url: 'https://www.instagram.com/build_forwardorg/', color: '#e1306c' },
    { id: 'tiktok', name: 'TikTok', handle: '@buildforwardorg', url: 'https://www.tiktok.com/@buildforwardorg', color: '#111111' },
    { id: 'linkedin', name: 'LinkedIn', handle: 'company/buildforwardorg', url: 'https://www.linkedin.com/company/buildforwardorg/', color: '#0a66c2' },
  ],

  // Official 2026–27 schedule. `at` / `until` are exact instants (Houston time, with UTC offset; CDT from Mar 14),
  // so the schedule can show them in Central or the viewer's local time.
  // type: 'open' | 'live' (a session) | 'optional' | 'deadline' | 'phase' (multi-day) | 'result'
  // `key: true` = a headline milestone (hero countdown, header chip).
  tz: 'America/Chicago',
  timeline: [
    { id: 'register', group: 'signup', label: 'Registration opens', type: 'open', at: '2027-01-04T09:00:00-06:00', key: true },
    { id: 'opening', group: 'signup', label: 'Virtual opening ceremony', type: 'live', at: '2027-01-24T17:30:00-06:00', until: '2027-01-24T18:00:00-06:00', key: true },
    { id: 'momen', group: 'signup', label: 'Momen workshop & founder talk', type: 'live', at: '2027-01-24T18:00:00-06:00', until: '2027-01-24T19:30:00-06:00' },
    { id: 'buildopen', group: 'build', label: 'Build period opens: challenges released', type: 'open', at: '2027-01-25T09:00:00-06:00', key: true },
    { id: 'teams', group: 'build', label: 'Team-building & Q&A', type: 'optional', at: '2027-02-20T11:00:00-06:00', until: '2027-02-20T12:00:00-06:00' },
    { id: 'checkin', group: 'build', label: 'Progress check-in', type: 'optional', at: '2027-03-06T11:00:00-06:00', until: '2027-03-06T12:00:00-06:00' },
    { id: 'subqa', group: 'build', label: 'Submission & project-feedback session', type: 'optional', at: '2027-03-20T11:00:00-05:00', until: '2027-03-20T12:00:00-05:00' },
    { id: 'submit', group: 'build', label: 'Registration & submissions close', type: 'deadline', at: '2027-03-27T23:59:00-05:00', key: true },
    { id: 'judging', group: 'results', label: 'Judges review submissions', type: 'phase', at: '2027-03-28T00:00:00-05:00', until: '2027-04-07T23:59:00-05:00' },
    { id: 'finalists', group: 'results', label: 'Finalists notified', type: 'result', at: '2027-04-08T18:00:00-05:00' },
    { id: 'pitches', group: 'results', label: 'Virtual finalist pitches & judging', type: 'live', at: '2027-04-10T10:00:00-05:00', until: '2027-04-10T12:30:00-05:00', key: true },
    { id: 'winners', group: 'results', label: 'Winners announced & Launch Fellowship invitations', type: 'result', at: '2027-04-11T18:00:00-05:00', key: true },
    { id: 'fresp', group: 'fellowship', label: 'Launch Fellowship responses due', type: 'deadline', at: '2027-04-18T23:59:00-05:00' },
    { id: 'fkick', group: 'fellowship', label: 'Launch Fellowship kickoff', type: 'live', at: '2027-06-12T10:00:00-05:00', until: '2027-06-12T11:00:00-05:00', key: true },
    { id: 'mentor', group: 'fellowship', label: 'Weekly team–mentor meetings', type: 'phase', at: '2027-06-12T00:00:00-05:00', until: '2027-08-14T23:59:00-05:00' },
    { id: 'fmid', group: 'fellowship', label: 'Fellowship midpoint group meeting', type: 'live', at: '2027-07-10T10:00:00-05:00', until: '2027-07-10T11:00:00-05:00' },
    { id: 'smat', group: 'fellowship', label: 'Showcase materials & progress updates due', type: 'deadline', at: '2027-08-07T23:59:00-05:00' },
    { id: 'showcase', group: 'fellowship', label: 'Virtual Impact Showcase & fellowship close', note: 'Open to everyone to watch', type: 'live', at: '2027-08-14T10:00:00-05:00', until: '2027-08-14T11:30:00-05:00', key: true },
  ],
}

export function primaryCta() {
  // Stay on the interest list until a registration link exists, so the button is never empty.
  const registering = event.phase === 'register' && Boolean(event.links.register)
  return {
    label: registering ? 'Register' : 'Join the interest list',
    href: registering ? event.links.register : event.links.updates,
  }
}
