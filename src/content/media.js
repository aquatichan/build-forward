// Images used across the site. Everything here is a labeled PLACEHOLDER (made by scripts/make-placeholders.mjs).
// To swap in real photos: drop files into public/photos/ (only with signed photo releases) and change `src`.

export const photos = [
  { src: '/placeholders/photo-01.jpg', alt: 'Placeholder for a build day photo', title: 'Build day' },
  { src: '/placeholders/photo-04.jpg', alt: 'Placeholder for a student builders photo', title: 'Student builders' },
  { src: '/placeholders/photo-02.jpg', alt: 'Placeholder for a team at work photo', title: 'Team at work' },
  { src: '/placeholders/photo-05.jpg', alt: 'Placeholder for a workshop photo', title: 'Workshop' },
  { src: '/placeholders/photo-03.jpg', alt: 'Placeholder for a prototype testing photo', title: 'Prototype testing' },
  { src: '/placeholders/photo-06.jpg', alt: 'Placeholder for a mentor session photo', title: 'Mentor session' },
  { src: '/placeholders/photo-07.jpg', alt: 'Placeholder for a demo day photo', title: 'Demo day' },
  { src: '/placeholders/photo-08.jpg', alt: 'Placeholder for a pitch practice photo', title: 'Pitch practice' },
]

// Collectible cards for participating schools (front art per school). Keyed by NCES name.
export const schoolCards = {
  'Westside High School': '/placeholders/school-westside.jpg',
  'Carnegie Vanguard High School': '/placeholders/school-carnegie.jpg',
  'Bellaire High School': '/placeholders/school-bellaire.jpg',
}

// Sponsor / partner stickers. Click a sticker to peel it off and reveal who they are.
// name: company name · pitch: one sentence on what the company does · provides: what they give the challenge.
// Leave pitch/provides empty ('') until the sponsor confirms the wording; the card shows "Details coming soon".
export const sponsors = [
  { src: '/sponsors/graphify.png', name: 'Graphify Labs', note: 'YC S26', pitch: 'Code knowledge graphs that give AI coding agents and teams shared context: auto wiki, PR reviews and memory.', provides: 'Best Use of Graphify award: 1 month of Graphify Pro for the winning team.', width: 150, rotate: -8 },
  { src: '/sponsors/momen.png', name: 'Momen', note: 'Tool sponsor', pitch: 'An AI + no-code platform for building full-stack, AI-powered apps.', provides: '$100 credit for every participant, $2,000 credit per winner, and a pre-build workshop.', width: 150, rotate: 6 },
  { src: '/sponsors/scrimba.png', name: 'Scrimba', note: 'Prize partner', pitch: 'Interactive coding courses you can pause and edit, from web dev to AI.', provides: 'Up to 10 one-year Scrimba Pro subscriptions for winners.', width: 150, rotate: -4 },
  { src: '/placeholders/sponsor-04.png', name: 'Sponsor 04', note: 'Placeholder', pitch: '', provides: '', width: 150, rotate: 9 },
]
