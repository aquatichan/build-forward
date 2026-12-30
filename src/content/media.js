// To swap in real photos: drop files into public/photos/ (only with signed photo releases) and change `src`.

// PLACEHOLDER photos found online, until real Build Forward event photos (with releases) arrive.
export const photos = [
  { src: '/photos/hackathon-table.jpg', alt: '', title: 'Hackathon table' },
  { src: '/photos/team-celebration.jpg', alt: '', title: 'Team celebration' },
  { src: '/photos/hack-night.jpg', alt: '', title: 'Hack night' },
  { src: '/photos/fireside-chat.jpg', alt: '', title: 'Fireside chat' },
  { src: '/photos/first-startup.jpg', alt: '', title: 'First startup' },
  { src: '/photos/keynote-stage.jpg', alt: '', title: 'Keynote' },
  { src: '/photos/dorm-build.jpg', alt: '', title: 'Dorm-room build' },
  { src: '/photos/internship.jpg', alt: '', title: 'Internship' },
  { src: '/photos/first-computer.jpg', alt: '', title: 'First computer' },
]

// Sponsors & partners: shown in the ribbon under the Stories photos (hover a logo for its card).
// name: company name · pitch: one sentence on what the company does · provides: what they give the challenge.
// yc: true shows the Y Combinator mark (only for confirmed YC companies).
// Leave pitch/provides empty ('') until the sponsor confirms the wording; the card shows "Details coming soon".
export const sponsors = [
  { src: '/sponsors/notion.png', url: 'https://www.notion.com', color: '#37352f', name: 'Notion', note: 'Sponsor', pitch: 'A connected workspace for notes, docs, wikis and projects.', provides: '' },
  { src: '/sponsors/linear.png', url: 'https://linear.app', color: '#5e6ad2', name: 'Linear', note: 'Sponsor', pitch: 'Planning and issue tracking for teams that build software.', provides: '' },
  { src: '/sponsors/winter.png', url: 'https://winterflightrescue.com/', color: '#d9480f', name: 'Winter', yc: true, note: 'Challenge partner', pitch: 'An autonomous search-and-rescue aircraft that finds missing people and lowers supplies to them by winch.', provides: 'Challenge partner: A rescue package that hangs from a winch' },
  { src: '/sponsors/houston.png', url: 'https://www.houstontx.gov', color: '#1b4f9c', name: 'City of Houston', note: 'Challenge partner', pitch: 'The city government of Houston, Texas.', provides: 'Challenge partner: to be announced' },
  { src: '/sponsors/shockwaves.png', url: 'https://www.linkedin.com/company/wavesofshock/', color: '#8a6a12', name: 'Shockwaves Robotics', note: 'Partner', pitch: 'FTC team 38213, a student-led rookie robotics team from Plano, Texas.', provides: 'Marketing and outreach' },
  { src: '/sponsors/builddallas.png', url: 'https://www.linkedin.com/company/build-dallas/', color: '#1f6fd1', name: 'Build Dallas', note: 'Partner', pitch: 'A hub connecting startup, builder and innovation communities across Dallas-Fort Worth.', provides: 'Marketing and outreach' },
  { src: '/sponsors/graphify.png', url: 'https://app.graphify.com', color: '#2f9e5b', name: 'Graphify Labs', yc: true, note: 'Award sponsor · YC S26', pitch: 'Code knowledge graphs that give AI coding agents and teams shared context: auto wiki, PR reviews and memory.', provides: 'Best Use of Graphify award · free plan for every team', width: 150, rotate: -8 },
  { src: '/sponsors/momen.png', url: 'https://momen.app/', color: '#1f8bff', name: 'Momen', note: 'Tool sponsor', pitch: 'An AI + no-code platform for building full-stack, AI-powered apps.', provides: 'Momen Prize · credit for every builder · opening workshop', width: 150, rotate: 6 },
  { src: '/sponsors/scrimba.png', url: 'https://scrimba.com/', color: '#6a4cff', name: 'Scrimba', note: 'Prize partner', pitch: 'Interactive coding courses you can pause and edit, from web dev to AI.', provides: 'Scrimba Pro for winners', width: 150, rotate: -4 },
  { src: '/sponsors/fulminare.png', url: 'https://fulmina.re/', color: '#3a342e', name: 'Fulminare', note: 'Tool sponsor', pitch: 'A free AI agent with its own cloud computer that does the work and hands you the finished result.', provides: 'Free access for participants · prizes for winning teams', width: 150, rotate: 5 },
  { src: '/sponsors/interviewcake.png', url: 'https://www.interviewcake.com', color: '#3fa9d4', name: 'Interview Cake', note: 'Resource partner', pitch: 'A coding interview prep course that teaches you how to break down and solve problems.', provides: '7-day full course access for up to 50 participants', width: 150, rotate: -6 },
  { src: '/sponsors/tin.png', url: 'https://tin.computer', color: '#8a7f6a', name: 'Tin Computer', note: 'Growth sponsor', pitch: 'Tin is an autonomous growth agent for startups.', provides: '$299 Tin Growth credit for up to 100 teams', width: 150, rotate: -5 },
  { src: '/sponsors/compudopt.png', url: 'https://www.compudopt.org/', color: '#1d7fd1', name: 'Compudopt', note: 'Nonprofit partner', pitch: 'A Houston nonprofit that refurbishes donated computers and gets them, with digital skills training, to families in need.', provides: 'Challenge partner: Navigating digital access', width: 150, rotate: 4 },
  { src: '/sponsors/secondservings.png', url: 'https://www.secondservingshouston.org', color: '#1f9d55', name: 'Second Servings', note: 'Nonprofit partner', pitch: 'A Houston nonprofit that rescues surplus prepared and perishable food and delivers it same-day to shelters, soup kitchens and other nonprofits.', provides: 'Challenge partner: Donor impact reports', width: 150, rotate: -3 },
  { src: '/sponsors/houstonfoodbank.png', url: 'https://www.houstonfoodbank.org', color: '#6aa81f', name: 'Houston Food Bank', note: 'Nonprofit partner', pitch: 'The largest food bank in the country, providing food for better lives across 18 counties in Southeast Texas.', provides: 'Challenge partner: to be announced', width: 150, rotate: 5 },
  { src: '/sponsors/6ai.png', url: 'https://6aiatx.com/', color: '#3d5bd9', name: '6AI', note: 'Challenge partner & sponsor', pitch: 'An SEO and GEO (AI search) agency that helps businesses get found on Google and in AI answers like ChatGPT.', provides: 'Challenge partner: Cheaper AI-agent research', width: 150, rotate: -5 },
  { src: '/sponsors/bayoucitywaterkeeper.png', url: 'https://bayoucitywaterkeeper.org', color: '#1d4fa8', name: 'Bayou City Waterkeeper', note: 'Nonprofit partner', pitch: 'A Houston nonprofit that protects and restores the waterways of the Lower Galveston Bay watershed through advocacy, education and community action.', provides: 'Challenge partner: Water justice for Houston neighbors', width: 150, rotate: 3 },
  { src: '/sponsors/bootdev.png', url: 'https://www.boot.dev', color: '#1f5fae', name: 'Boot.dev', note: 'Resource partner', pitch: 'A hands-on, gamified platform for learning to code, with backend development in Python, Go and SQL.', provides: 'Monthly codes for participants', width: 150, rotate: 4 },
  { src: '/sponsors/hackclub.png', url: 'https://hackclub.com', color: '#ec3750', name: 'Hack Club', note: 'Fiscal sponsor & partner', pitch: 'A nonprofit network of high school coders and makers. Its HCB program is a fiscal sponsor for teen-led projects.', provides: 'Fiscal sponsorship for Build Forward', width: 150, rotate: -4 },
]
