// Awards. Prizes are TBD; fill in `prize` strings as sponsors confirm them.

// Everyone who submits gets recognized; challenge finalists and winners move up from there.
export const tiers = [
  { icon: 'ticket', name: 'Every participant', text: 'A certificate of participation, plus the sponsor perks listed under Resources.' },
  { icon: 'flag', name: 'Challenge finalist', text: 'The top projects in each challenge, chosen to present to the judges.' },
  { icon: 'exhibit', name: 'Challenge winner', text: 'The best project in each challenge. Challenge winners compete for the Grand Awards.' },
]

// Challenges come from our nonprofit partners. Until a partnership is confirmed, a slot shows as a placeholder.
// Fill in as confirmed: { partner: 'Nonprofit name', name: 'Challenge title', text: 'One line on the problem', icon, color, sponsor: '' }
export const tracks = [
  {
    partner: 'Compudopt',
    art: 'laptop',
    logo: '/sponsors/compudopt.png',
    url: 'https://www.compudopt.org/',
    name: 'Navigating digital access',
    text: 'Help Houston families find their way to devices, digital literacy programs and ongoing technology support.',
    prompt: {
      problem: 'Families who need technology often don’t know where to start. Getting a device, joining a digital literacy program and finding ongoing tech support all happen in different places, and it’s hard to see what’s available and who to turn to. Compudopt works with schools, community organizations and families across Houston to provide access to technology and digital literacy education, and wants these resources to be easier to reach and easier to navigate.',
      ask: 'Design and build a tool that helps families find their way through the resources available to them in three areas: obtaining devices, accessing digital literacy programs, and finding ongoing technology support.',
      think: [
        'Who is using it: parents and caregivers, students, and the school and community staff who help them.',
        'How someone with little tech experience, a small screen or limited English would find the right next step.',
        'How the information stays accurate and easy for Compudopt to keep up to date.',
        'What “easier to navigate” looks like in practice: fewer steps, plainer words, clearer answers.',
      ],
    },
    icon: 'partners', color: '#1d7fd1', sponsor: '',
  },
  {
    partner: 'Second Servings of Houston',
    art: 'truck',
    logo: '/sponsors/secondservings.png',
    url: 'https://www.secondservingshouston.org',
    name: 'Donor impact reports',
    text: 'Turn food pickup and delivery data into a clear, shareable monthly impact report for the donors who keep Houston fed.',
    prompt: {
      problem: 'Second Servings tracks every food pickup and delivery in Salesforce. They haven’t been able to easily create and send a simple monthly “Impact Report” to their key food donors, such as Trader Joe’s, Whole Foods Market and Marriott Marquis.',
      ask: 'Build a monthly Impact Report for a food donor. It should show the pounds donated and other relevant statistics: the estimated number of people served, meal equivalents, methane and CO₂ emissions prevented, the year-to-date amount, and a comparison to the previous year.',
      needs: [
        'Graphically attractive and easy to understand at a glance.',
        'Readable on a phone, so staff can pull it up when calling on a donor.',
        'Easy to email.',
        'Printable as a flyer donors can post in their break rooms to inform employees.',
      ],
      think: [
        'How the numbers get from Salesforce into the report each month without a lot of manual work.',
        'How one design can produce a report for many different donors.',
        'Which statistics matter most to a donor’s employees, who may only glance at the flyer.',
      ],
    },
    icon: 'partners', color: '#1f9d55', sponsor: '',
  },
  {
    partner: 'Houston Food Bank',
    art: 'apple',
    logo: '/sponsors/houstonfoodbank.png',
    url: 'https://www.houstonfoodbank.org',
    name: 'Challenge to be announced',
    text: 'The largest food bank in the country serves 18 counties. Its team is choosing the problem students will tackle.',
    note: 'Challenge to be announced',
    icon: 'partners', color: '#6aa81f', sponsor: '',
  },
  {
    partner: '6AI',
    art: 'browser',
    logo: '/sponsors/6ai.png',
    url: 'https://6aiatx.com/',
    name: 'Cheaper AI-agent research',
    text: 'Claude agents that search the web through a browser burn through credits. Find a way to get the same research for a fraction of the cost.',
    prompt: {
      problem: '6AI uses Claude agents to do search-engine and AI-search (SEO and GEO) research. The agents drive a real browser through Chrome MCP and run searches manually, one page at a time. It works, but every search spends a lot of credits, and the bill grows with every site and every query.',
      ask: 'Design and build a way for these agents to do the same research for much less. It can be a tool, a wrapper, a caching layer or a different workflow, as long as the answers stay as good as before and the cost per task clearly drops.',
      needs: [
        'Measurably cheaper: show the cost of a task before and after.',
        'Just as accurate: the research results should not get worse.',
        'Works with Claude agents and the tools 6AI already uses.',
      ],
      think: [
        'Where the credits actually go: page snapshots, screenshots, repeated visits to the same page, or long outputs fed back to the model.',
        'Which steps need a browser at all, and which could use a cheaper way to fetch the same information.',
        'What can be cached or reused between searches, and what must stay fresh.',
        'How to prove a cheaper run is still correct, so “cheaper” never quietly means “worse”.',
      ],
    },
    icon: 'partners', color: '#3d5bd9', sponsor: '',
  },
  {
    partner: 'Bayou City Waterkeeper',
    art: 'drop',
    logo: '/sponsors/bayoucitywaterkeeper.png',
    url: 'https://bayoucitywaterkeeper.org',
    name: 'Water justice for Houston neighbors',
    text: 'Help neighbors see what is happening to the water around them, from sewage overflows to the land and drainage projects in their community.',
    prompt: {
      problem: 'Bayou City Waterkeeper works to protect and restore the waterways of the Lower Galveston Bay watershed through advocacy, education and community action. Two problems keep coming up. The City of Houston reports sewage overflow data, but it is hard for neighbors to read and see what happened near them. And when neighbors want to turn an idea, such as green space or a drainage project, into something real, it is hard to know where to start.',
      ask: 'Choose one of these two directions and build a working prototype for it.',
      needs: [
        'Option A, a quarterly “Poo Report”: a short, shareable report built from City of Houston sewage overflow data. It shows how much sewage the city reported spilling each quarter, where overflows occurred, and which locations had repeat spills. Use maps and simple visuals so neighbors can see what happened in their area and how patterns change from quarter to quarter.',
        'Option B, a neighbor’s guide to green space and drainage: pick a possible green space site or a proposed drainage project in Northeast or East Houston, and prototype a practical guide for neighbors. It could explain the roles of the City of Houston, Harris County and the Harris County Flood Control District, who makes which decisions and when, and when neighbors can weigh in early enough to shape a project.',
      ],
      think: [
        'Who will use it: neighbors with no technical background who want a clear answer quickly.',
        'For Option A: how the report can be refreshed each quarter from new data without starting over.',
        'For Option B: how neighbors can find who owns a property, what it takes to buy it or secure long-term access, and which local resources can help.',
        'For Option B: how neighbors can learn a site’s past uses, find out whether soil or water testing is needed, and understand what the results mean for how the land can be used.',
        'How neighbors can keep influence over how a space is used and cared for once a project is built.',
      ],
    },
    icon: 'partners', color: '#1d4fa8', sponsor: '',
  },
  {
    partner: 'City of Houston',
    art: 'skyline',
    logo: '/sponsors/houston.png',
    url: 'https://www.houstontx.gov',
    name: 'City challenge to be announced',
    text: 'The City of Houston is a challenge partner. The problem students will tackle is still being chosen.',
    note: 'Challenge to be announced',
    icon: 'partners', color: '#1b4f9c', sponsor: '',
  },
  {
    // Approved by Winter with edits. The hook CAD and fit-check files go to registered teams only:
    // never put them, or a 3D view built from them, in public/ or in this repo.
    partner: 'Winter',
    yc: true,
    feature: true, // full-width card
    art: 'drone',
    logo: '/sponsors/winter.png',
    url: 'https://winterflightrescue.com/',
    name: 'A rescue package that hangs from a winch',
    text: 'Winter’s aircraft finds a missing person, hovers and lowers supplies on a hook. Design the package on the end of the line.',
    prompt: {
      problem: 'Winter builds an autonomous search-and-rescue aircraft. It looks for a missing person with a thermal camera, then hovers and lowers supplies on a winch, without landing. Until a rescue team arrives, what comes down on that hook is all the help the person has.',
      ask: 'Design and prototype a package that hangs from Winter’s winch hook and helps the person on the ground. What goes in it, and what it can do, is up to you, within reason.',
      needs: [
        'Weigh 5 lb (2.3 kg) or less, contents included.',
        'Measure 12 x 8 x 8 in (30 x 20 x 20 cm) or less. The height limit is 8 in (20 cm), handle included, because there is little room under the hook when the drone is on the ground.',
        'Hang from the hook by a soft handle, like a webbing strap. The hook is 40 mm (1.6 in) wide and 73 mm (2.9 in) front to back.',
        'Have a handle that is 20 mm (0.79 in) or less, including folds and stitching. The tightest spot it passes through on the hook is 21.8 mm (0.86 in). Standard 3/4 in (19 mm) webbing works.',
        'Have nothing loose. The package rides outside the aircraft, in the wind.',
        'Fit Winter’s hook. Registered teams get the hook’s CAD file to design around, plus a file to 3D print for checking the fit at home. The print is only for checking fit. Never hang weight from it.',
      ],
      think: [
        'Who opens it: someone who may be cold, hurt, frightened or alone in the dark.',
        'What they need first, and how they know what to do without anyone there to explain.',
        'How the package behaves on the way down: swinging, spinning, catching on branches, touching the ground.',
        'How the handle stays on the hook in the air and comes off easily on the ground.',
        'What every item weighs, and whether it earns its place in the 5 lb.',
      ],
      after: 'Winter will test the winning package with its drone. For safety reasons, it cannot promise the package will be used on real pilot missions.',
    },
    icon: 'partners', color: '#d9480f', sponsor: '',
  },
]

// Grand Awards: the top three projects from among the challenge winners.
export const grandNote = 'The top three projects from among the challenge winners.'

export const special = {
  note: 'Bonus awards from our sponsors, open to every challenge. More open as sponsors join.',
  // { name, sponsor, logo, color, text (what wins it), prize, link }. Company details live on the sponsor sticker.
  awards: [
    {
      name: 'Best Use of Graphify',
      sponsor: 'Graphify Labs',
      yc: true,
      logo: '/sponsors/graphify.png',
      color: '#2f9e5b',
      text: 'The project that makes the smartest use of a Graphify code knowledge graph with its AI coding agent.',
      prize: 'Graphify Pro for 1 month, for everyone on the winning team',
      link: { label: 'graphify.com', url: 'https://app.graphify.com' },
    },
    {
      name: 'Momen Prize',
      sponsor: 'Momen',
      logo: '/sponsors/momen.png',
      color: '#1f8bff',
      text: 'For winning projects built with Momen, the AI + no-code app builder.',
      prize: '$2,000 in Momen credit for each winner',
      link: { label: 'momen.app', url: 'https://momen.app/' },
    },
    {
      name: 'Scrimba Pro',
      sponsor: 'Scrimba',
      logo: '/sponsors/scrimba.png',
      color: '#6a4cff',
      text: 'A year of interactive coding courses to keep leveling up after the hackathon.',
      prize: 'Up to 10 one-year Scrimba Pro subscriptions for winners',
      link: { label: 'scrimba.com', url: 'https://scrimba.com/' },
    },
  ],
}
