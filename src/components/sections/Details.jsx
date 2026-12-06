import { facts, rules } from '../../content/details.js'
import { event } from '../../content/event.js'
import Icon from '../ui/Icon.jsx'

// Details: the key facts and a rulebook preview (the rulebook link goes live in event.links.rulebook).
export default function Details() {
  const rulebook = event.links.rulebook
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
            <img className="rulebook__mark" src="/brand/bf-mark-t.png" alt="" width="994" height="656" loading="lazy" />
            <span className="rulebook__tag">{rules.status}</span>
            <h3 className="rulebook__title">
              The <em>rulebook</em>
            </h3>
            <p className="rulebook__note">{rules.note}</p>
            <a
              className={`rulebook__link${rulebook ? '' : ' is-soon'}`}
              href={rulebook || '#rulebook'}
              {...(rulebook ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: (e) => e.preventDefault(), 'aria-disabled': 'true' })}
            >
              Read the full rulebook <Icon name="arrowUpRight" size={15} />
              {!rulebook && <small>Link coming soon</small>}
            </a>
          </div>
          <ol className="rulebook__toc">
            {rules.topics.map((r, i) => (
              <li key={r.title} className={r.text ? 'is-set' : ''}>
                <span className="rulebook__icon"><Icon name={r.icon} size={20} strokeWidth={1.75} /></span>
                <div>
                  <span className="rulebook__n">§{i + 1}</span>
                  <strong>{r.title}</strong>
                  <p>{r.text || 'Wording being finalized'}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
