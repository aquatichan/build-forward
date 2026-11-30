// Judging criteria + deliverables. Set `status` to 'final' once the wording is confirmed.
export const judging = {
  status: 'draft', // 'draft' | 'final'
  note: 'Draft. The final judging criteria are announced at kickoff.',
  deadline: null, // ISO date when confirmed, e.g. '2027-02-15'

  // What judges look for. No points: each project is judged on how well it does all of these together.
  criteria: [
    { icon: 'ideate', name: 'Solves the problem', text: 'How well the solution actually solves the problem it set out to fix, for the people who have it.' },
    { icon: 'code', name: 'Technical depth', text: 'The core features work in the demo, the build is sound, and every team member can explain how it works.' },
    { icon: 'build', name: 'Practicality', text: 'It makes sense in the real world: people would actually use it, and it fits how they already work.' },
    { icon: 'flag', name: 'Implementability', text: 'A clear, realistic path to launch: what it would take (people, cost, data, rules) to put it into use.' },
    { icon: 'heart', name: 'Design & usability', text: 'Someone new can use it without help. It is clear, readable and accessible.' },
    { icon: 'share', name: 'Pitch', text: 'Explains the problem, the solution and its impact clearly within the time limit.' },
  ],

  deliverables: [
    { icon: 'code', title: 'Public code repo', text: 'Judges read the source here, so make sure the repository is public.' },
    { icon: 'arrowUpRight', title: 'Working demo link', text: 'Host web apps on Firebase, Vercel, Netlify or similar. For phone apps, link a video of your team using it.' },
    { icon: 'share', title: '2-minute pitch video', text: 'The problem, who it helps and how it works. Upload to YouTube or Google Drive and set it to public.' },
    { icon: 'flag', title: 'Path to launch', text: 'What it would take to put it into real use: people, devices, data, cost.' },
  ],
  aiNote: 'The submission form also asks which AI tools you used and what for.',
}
