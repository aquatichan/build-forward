// Header + footer navigation, in page order.
export const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'how', label: 'How It Works' },
  { id: 'rulebook', label: 'Rulebook' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'judging', label: 'Judging' },
  { id: 'awards', label: 'Awards' },
  { id: 'resources', label: 'Resources' },
  { id: 'programs', label: 'Programs' },
  { id: 'people', label: 'People' },
  { id: 'faq', label: 'FAQ' },
]

// The header shows a shorter set so it fits on one line next to the countdown and the CTA.
export const HEADER_NAV = NAV.filter((n) => ['how', 'rulebook', 'challenges', 'schedule', 'judging', 'awards', 'resources'].includes(n.id)).map((n) =>
  n.id === 'how' ? { ...n, label: 'How it works' } : n,
)
