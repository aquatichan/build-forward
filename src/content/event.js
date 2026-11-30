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
    devpost: '', // Devpost hackathon page (paste the URL once it is created)
    bringSchool: '', // "Bring your school" form (user to provide)
    contactEmails: [], // e.g. ['name@example.com', 'name2@example.com']
  },

  socials: [
    { name: 'Discord', url: 'https://discord.gg/9dDe5D9A4X' },
    { name: 'Instagram', url: 'https://www.instagram.com/build_forwardorg/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@buildforwardorg' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/buildforwardorg/' },
  ],

  // Official 2026–27 schedule. All times US Central (Houston); `at` carries the UTC offset (CDT from Mar 14).
  // `time` is the display text. `key: true` milestones get a button under the countdown calendar.
  tz: 'Central Time (Houston)',
  timeline: [
    { id: 'register', label: 'Registration opens', date: '2027-01-04', at: '2027-01-04T09:00:00-06:00', time: '9:00 AM', key: true },
    { id: 'opening', label: 'Opening ceremony & build begins', date: '2027-02-06', at: '2027-02-06T10:00:00-06:00', time: '10:00 AM – 12:00 PM', key: true },
    { id: 'teams', label: 'Team-building & Q&A (optional)', date: '2027-02-20', at: '2027-02-20T11:00:00-06:00', time: '11:00 AM – 12:00 PM' },
    { id: 'checkin', label: 'Progress check-in (optional)', date: '2027-03-06', at: '2027-03-06T11:00:00-06:00', time: '11:00 AM – 12:00 PM' },
    { id: 'subqa', label: 'Final submission Q&A (optional)', date: '2027-03-20', at: '2027-03-20T11:00:00-05:00', time: '11:00 AM – 12:00 PM' },
    { id: 'submit', label: 'Registration & submissions close', date: '2027-03-27', at: '2027-03-27T23:59:00-05:00', time: '11:59 PM', key: true },
    { id: 'judging', label: 'Judging', date: '2027-03-28', end: '2027-04-07', at: '2027-03-28T00:00:00-05:00', time: 'Through 11:59 PM Apr 7' },
    { id: 'finalists', label: 'Finalists announced', date: '2027-04-08', at: '2027-04-08T18:00:00-05:00', time: '6:00 PM' },
    { id: 'pitches', label: 'Finalist pitches & judging', date: '2027-04-10', at: '2027-04-10T10:00:00-05:00', time: '10:00 AM – 12:30 PM', key: true },
    { id: 'winners', label: 'Winners & fellowship invitations', date: '2027-04-11', at: '2027-04-11T18:00:00-05:00', time: '6:00 PM', key: true },
    { id: 'fresp', label: 'Fellowship responses due', date: '2027-04-18', at: '2027-04-18T23:59:00-05:00', time: '11:59 PM' },
    { id: 'fkick', label: 'Fellowship kickoff', date: '2027-06-12', at: '2027-06-12T10:00:00-05:00', time: '10:00 – 11:00 AM', key: true },
    { id: 'fmid', label: 'Fellowship midpoint meeting', date: '2027-07-10', at: '2027-07-10T10:00:00-05:00', time: '10:00 – 11:00 AM' },
    { id: 'smat', label: 'Showcase materials due', date: '2027-08-07', at: '2027-08-07T23:59:00-05:00', time: '11:59 PM' },
    { id: 'showcase', label: 'Impact Showcase & fellowship close', date: '2027-08-14', at: '2027-08-14T10:00:00-05:00', time: '10:00 – 11:30 AM', key: true },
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
