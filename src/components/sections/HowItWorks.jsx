import Icon from '../ui/Icon.jsx'

// How it works: four phases, one short paragraph each. Dates and deliverables have their own sections.
const PHASES = [
  { icon: 'ideate', title: 'Ideate', when: 'Jan 24 – Feb 20', color: '#f0a400', text: 'Pick a nonprofit’s challenge, find your team, and talk to the people who have the problem.', link: { href: '#challenges', label: 'See the challenges' } },
  { icon: 'build', title: 'Build', when: 'Jan 25 – Mar 27', color: '#2563ff', text: 'Ship a first version early, use your sponsor credits, and test it with real users.', link: { href: '#perks', label: 'Sponsor perks' } },
  { icon: 'share', title: 'Share', when: 'Due Mar 27', color: '#7a1cff', text: 'Submit your code, a working demo, a short pitch video and a plan to launch.', link: { href: '#judging', label: 'What you submit' } },
  { icon: 'exhibit', title: 'Exhibit', when: 'Apr 8 – Aug 14', color: '#2f9e5b', text: 'Finalists pitch live. Winning teams join a summer fellowship with weekly mentor meetings and a public showcase.', link: { href: '#schedule', label: 'See the dates' } },
]

export default function HowItWorks() {
  return (
    <section id="how" className="section how">
      <div className="section__inner">
        <h2 className="section-title reveal">
          How it <em className="accent">works</em>
        </h2>
        <p className="lede reveal">From a nonprofit&rsquo;s real problem to something people use, in four phases.</p>
        <ol className="phases">
          {PHASES.map((p, i) => (
            <li key={p.title} className="phase reveal" style={{ '--c': p.color, '--d': `${i * 90}ms` }}>
              <span className="phase__icon"><Icon name={p.icon} size={26} strokeWidth={1.75} /></span>
              <h3 className="phase__name">{p.title}</h3>
              <span className="phase__when"><Icon name="calendar" size={14} /> {p.when}</span>
              <p className="phase__lead">{p.text}</p>
              <a className="phase__link" href={p.link.href}>{p.link.label} <Icon name="arrowRight" size={14} /></a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
