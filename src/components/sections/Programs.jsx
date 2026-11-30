import { programs } from '../../content/resources.js'
import { primaryCta } from '../../content/event.js'
import Icon from '../ui/Icon.jsx'

const STATUS = { now: 'Happening now', next: 'Coming up', later: 'Future' }

// Programs & future events: each one has its own anchor (#program-<id>) so it can be linked directly.
export default function Programs() {
  const cta = primaryCta()
  return (
    <section id="programs" className="section programs">
      <div className="section__inner">
        <h2 className="section-title reveal">
          Programs &amp; <em className="accent">events</em>
        </h2>
        <ol className="prog-list">
          {programs.map((p, i) => (
            <li key={p.id} id={`program-${p.id}`} className={`prog is-${p.status} reveal`}>
              <span className="prog__n">{String(i + 1).padStart(2, '0')}</span>
              <div className="prog__body">
                <span className="prog__status">{STATUS[p.status]}</span>
                <h3 className="prog__name">{p.name}</h3>
                <p className="prog__when">{p.when}</p>
                <p className="prog__text">{p.text}</p>
                {p.href ? (
                  <a className="prog__cta" href={p.href}>{p.cta} <Icon name="arrowRight" size={15} /></a>
                ) : (
                  cta.href && <a className="prog__cta" href={cta.href} target="_blank" rel="noopener noreferrer">{cta.label} <Icon name="arrowUpRight" size={15} /></a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
