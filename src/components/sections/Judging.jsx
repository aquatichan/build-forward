import { event } from '../../content/event.js'
import { judging } from '../../content/judging.js'
import { CT, date, when } from '../../content/time.js'
import Icon from '../ui/Icon.jsx'

const DELIVERABLES = [
  { name: 'Public code repo', text: 'Judges read the source, so the repository must be public.' },
  { name: 'Working demo link', text: 'Host it anywhere. For phone apps, link a video of someone using it.' },
  { name: '2-minute pitch video', text: 'The problem, who it helps and how it works. Upload to YouTube as public or unlisted.' },
  { name: 'Path to launch', text: 'What real use would take: cost, devices, people, data, permissions, upkeep and partners.' },
]

// Judging: four deliverables due on one deadline, then what judges look for.
export default function Judging() {
  const due = event.timeline.find((m) => m.id === judging.deadlineId)
  return (
    <section id="judging" className="section judging">
      <div className="section__inner">
        <div className="judging__head reveal">
          <h2 className="section-title">
            What you <em className="accent">submit</em>
          </h2>
          <p className="judging__due">
            <Icon name="calendar" size={16} /> Due {date(due.at, CT, { weekday: 'long', month: 'long', day: 'numeric' })}, {when(due, CT)} CT
          </p>
        </div>

        <ul className="submit reveal">
          {DELIVERABLES.map((d) => (
            <li key={d.name}>
              <h3>{d.name}</h3>
              <p>{d.text}</p>
            </li>
          ))}
        </ul>

        {judging.pitchVideos.length > 0 && (
          <div className="examples reveal">
            <span>Example pitches</span>
            <ul>
              {judging.pitchVideos.map((v) => (
                <li key={v.url}>
                  <a href={v.url} target="_blank" rel="noopener noreferrer" title={v.sub}>{v.title} <Icon name="arrowUpRight" size={14} /></a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <h3 className="subsection-title judging__rubric-title reveal">
          What judges <em className="accent">look for</em>
        </h3>
        <p className="judging__note reveal">There are no points. Each project is judged on how well it does all of these together.</p>
        <dl className="criteria reveal">
          {judging.criteria.map((c) => (
            <div key={c.name}>
              <dt>{c.name}</dt>
              <dd><strong>{c.q}</strong> {c.strong}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
