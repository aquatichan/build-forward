import { judging } from '../../content/judging.js'
import Icon from '../ui/Icon.jsx'

const fmt = (iso) => (iso ? new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }) : 'Deadline TBA')

// Judging: what to submit, and what judges look for.
export default function Judging() {
  return (
    <section id="judging" className="section judging">
      <div className="section__inner">
        <div className="judging__head reveal">
          <h2 className="section-title">
            Four things, <em className="accent">one deadline</em>
          </h2>
          {judging.status === 'draft' && <p className="judging__draft">{judging.note}</p>}
        </div>

        {/* deliverables */}
        <ol className="deliverables">
          {judging.deliverables.map((d, i) => (
            <li key={d.title} className="deliverable reveal" style={{ '--d': `${i * 60}ms` }}>
              <span className="deliverable__n">{String(i + 1).padStart(2, '0')}</span>
              <Icon name={d.icon} size={22} strokeWidth={1.5} />
              <h3 className="deliverable__title">{d.title}</h3>
              <p>{d.text}</p>
            </li>
          ))}
        </ol>
        <p className="judging__meta">
          Due <strong>{fmt(judging.deadline)}</strong>. {judging.aiNote}
        </p>

        {/* criteria */}
        <h3 className="subsection-title judging__rubric-title reveal">
          What judges <em className="accent">look for</em>
        </h3>
        <div className="cards criteria">
          {judging.criteria.map((c) => (
            <article key={c.name} className="outline-card reveal">
              <div className="outline-card__top">
                <Icon name={c.icon} size={26} strokeWidth={1.5} />
              </div>
              <h3 className="display">{c.name}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
