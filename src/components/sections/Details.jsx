import { facts, rules } from '../../content/details.js'
import PeopleSpotlight from '../fx/PeopleSpotlight.jsx'
import Icon from '../ui/Icon.jsx'

// Details: the key facts, a rulebook preview, and the people behind it.
export default function Details() {
  return (
    <section id="details" className="section details">
      <div className="section__inner">
        <h2 className="section-title details__title reveal">
          The <em className="accent">details</em>
        </h2>
        <div className="facts">
          {facts.map((f, i) => (
            <article key={f.title} className="fact reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="fact__icon"><Icon name={f.icon} size={24} strokeWidth={1.75} /></span>
              <span className="fact__n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="fact__title">{f.title}</h3>
              <p className="fact__text">{f.text}</p>
            </article>
          ))}
        </div>

        {/* rulebook preview */}
        <div className="rulebook reveal">
          <div className="rulebook__cover">
            <span className="rulebook__tag">{rules.status}</span>
            <h3 className="rulebook__title">
              The <em>rulebook</em>
            </h3>
            <p className="rulebook__note">{rules.note}</p>
          </div>
          <ol className="rulebook__toc">
            {rules.topics.map((r, i) => (
              <li key={r.title} className={r.text ? 'is-set' : ''}>
                <span className="rulebook__n">§{i + 1}</span>
                <Icon name={r.icon} size={20} strokeWidth={1.75} />
                <div>
                  <strong>{r.title}</strong>
                  <p>{r.text || 'Wording being finalized'}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <h2 className="section-title details__title details__title--people reveal">
          The people <em className="accent">behind it</em>
        </h2>
        <PeopleSpotlight />
      </div>
    </section>
  )
}
