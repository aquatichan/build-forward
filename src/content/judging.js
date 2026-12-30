// Judging: deliverables + criteria, as written in the official rulebook (§5 and §6).
export const judging = {
  status: 'final', // 'draft' | 'final'
  deadlineId: 'submit', // timeline id of the submission deadline

  // The example pitch video shown in the deliverables. Paste a YouTube link.
  pitchVideo: { title: 'Jaxson Sprinkles’s Winning Pitch For Cadence (Teens Hack Houston)', url: 'https://www.youtube.com/watch?v=plWKzydyBZQ' },

  // The rulebook's pre-submit checklist.
  checklist: [
    { id: 'demo', label: 'Demo link opens in a private browser window' },
    { id: 'repo', label: 'Repo link works for people outside your team' },
    { id: 'video', label: 'Video is 2 to 3 minutes and plays without a download' },
    { id: 'summary', label: 'Summary names the nonprofit and the impact' },
    { id: 'credits', label: 'AI tools and outside assets are listed' },
  ],

  // What judges score: four equally weighted criteria.
  criteria: [
    {
      icon: 'heart', name: 'Impact for the nonprofit', short: 'Impact',
      q: 'Does it solve the partner’s real problem, and could they use it?',
      strong: 'The team can point to the person with the problem and show how their day gets better.',
      asks: ['Who did you talk to?', 'What changes for them on day one?', 'What would the first pilot look like?'],
    },
    {
      icon: 'code', name: 'Technical execution', short: 'Technical',
      q: 'Does it work, and is it well built?',
      strong: 'The core flow works live, and anyone on the team can explain how the parts fit together.',
      asks: ['What was the hardest part to build?', 'What happens if this input is wrong?', 'Which parts did AI tools help with?'],
    },
    {
      icon: 'ideate', name: 'Creativity and originality', short: 'Creativity',
      q: 'Is the approach fresh?',
      strong: 'The team has its own take on the problem and can say why it chose it.',
      asks: ['What did you try first?', 'What makes this different from what exists?'],
    },
    {
      icon: 'build', name: 'Usability and clarity', short: 'Usability',
      q: 'Is it easy to use, and is the demo clearly explained?',
      strong: 'Someone new can use it without help, and the demo makes the problem and solution obvious.',
      asks: ['Did you watch someone use it?', 'What did they get stuck on?'],
    },
  ],
}
