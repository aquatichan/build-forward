import Icon from '../ui/Icon.jsx'
import { BuildScene } from '../ui/Pixel.jsx'

// 05 How it works: four phases, each broken into the concrete things a team does, with when it happens.
const PHASES = [
  {
    title: 'Ideate', when: 'Jan 24 – Feb 20', color: '#f0a400',
    lead: 'Understand a real problem before you touch code.',
    steps: [
      { t: 'Get your challenge', d: 'Nonprofit partners present their problems at the Jan 24 opening ceremony; prompts are released Jan 25.', href: '#challenges' },
      { t: 'Form a team', d: 'Bring friends or meet teammates at the Feb 20 team-building session and on Discord.' },
      { t: 'Talk to real users', d: 'Ask the people who have the problem what actually gets in their way.' },
      { t: 'Pick one thing to fix', d: 'Narrow it to a single, specific need you can solve before Mar 27.' },
    ],
  },
  {
    title: 'Build', when: 'Jan 25 – Mar 27', color: '#2563ff',
    lead: 'Prototype fast, test early, and get help when you are stuck.',
    steps: [
      { t: 'Ship a first version', d: 'Get something working end to end, then make it better.' },
      { t: 'Use free tools', d: 'Claim sponsor credits and student packs to build with.', href: '#resources' },
      { t: 'Check in', d: 'Optional progress check-in on Mar 6 and a submission Q&A on Mar 20.', href: '#schedule' },
      { t: 'Test with users', d: 'Put it in front of the people it is for, and fix what confuses them.' },
    ],
  },
  {
    title: 'Share', when: 'Due Mar 27', color: '#7a1cff',
    lead: 'Show judges what you built, who it helps, and why it matters.',
    steps: [
      { t: 'Code repository', d: 'Public, or shared with the judges.', href: '#judging' },
      { t: 'Working demo link', d: 'A live site, app, notebook or prototype the judges can open.' },
      { t: '2–3 minute demo video', d: 'The problem, your solution and who it helps.' },
      { t: 'Written summary', d: 'One page on the problem and the impact you expect.' },
    ],
  },
  {
    title: 'Exhibit', when: 'Apr 8 – Aug 14', color: '#2f9e5b',
    lead: 'The best projects keep going after the hackathon ends.',
    steps: [
      { t: 'Finalists pitch live', d: 'Finalists are announced Apr 8 and pitch to judges on Apr 10.' },
      { t: 'Winners announced', d: 'Grand and special awards on Apr 11.', href: '#awards' },
      { t: 'Launch Fellowship', d: 'Winning teams keep building with weekly mentor meetings, Jun 12 – Aug 14.', href: '#programs' },
      { t: 'Impact Showcase', d: 'Fellowship teams present real-world results on Aug 14.' },
    ],
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="section how">
      <div className="section__inner">
        <h2 className="section-title reveal">
          How it <em className="accent">works</em>
        </h2>
        <p className="lede how__sub reveal">From a nonprofit&rsquo;s real problem to something people use, in four phases.</p>

        <ol className="phases">
          {PHASES.map((p, i) => (
            <li key={p.title} className="phase px reveal" style={{ '--c': p.color, '--d': `${i * 90}ms` }}>
              <BuildScene className="phase__scene" stage={i} color={p.color} />
              <h3 className="phase__name">{p.title}</h3>
              <span className="phase__when"><Icon name="calendar" size={14} /> {p.when}</span>
              <p className="phase__lead">{p.lead}</p>
              <ol className="phase__steps">
                {p.steps.map((s, k) => (
                  <li key={s.t}>
                    <span className="phase__dot" aria-hidden="true">{k + 1}</span>
                    <div>
                      <strong>{s.href ? <a href={s.href}>{s.t}</a> : s.t}</strong>
                      <p>{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
