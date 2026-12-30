import { programs } from '../../content/resources.js'
import { primaryCta } from '../../content/event.js'
import Icon from '../ui/Icon.jsx'

const STATUS = { now: 'This season', next: 'Coming up', later: 'Future' }

// 2027 as twelve windows, with the months a program runs lit up.
function Year({ months }) {
  return (
    <div className="year" aria-hidden="true">
      <span className="year__y">{months ? '2027' : 'Date to be announced'}</span>
      <ol>{[...'JFMAMJJASOND'].map((m, i) => <li key={i} className={months && i >= months[0] && i <= months[1] ? 'is-lit' : ''}><i />{m}</li>)}</ol>
    </div>
  )
}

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
          {programs.map((p) => (
            <li key={p.id} id={`program-${p.id}`} className={`prog px is-${p.status} reveal`}>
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
              <Year months={p.months} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
