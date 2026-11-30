import { event } from '../../content/event.js'
import { speakers } from '../../content/resources.js'
import Icon from '../ui/Icon.jsx'

const day = (iso) => new Date(iso + 'T12:00:00')
const fmt = (iso, o) => day(iso).toLocaleDateString('en-US', o)
const initials = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2)

// Schedule: the opening ceremony + keynote speakers up top, then every milestone of the 2026–27 season.
export default function Schedule() {
  const opening = event.timeline.find((m) => m.id === 'opening')
  const now = Date.now()
  const nextId = event.timeline.find((m) => new Date(m.at) > now)?.id
  return (
    <section id="schedule" className="section schedule">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">schedule</em>
        </h2>

        {/* opening ceremony */}
        <div className="opening reveal">
          <div className="opening__date" aria-hidden="true">
            <span>{fmt(opening.date, { month: 'short' })}</span>
            <strong>{day(opening.date).getDate()}</strong>
            <span>{fmt(opening.date, { weekday: 'short' })}</span>
          </div>
          <div className="opening__body">
            <p className="opening__kicker">Opening ceremony</p>
            <h3 className="opening__title">The build begins.</h3>
            <p className="opening__meta">
              {fmt(opening.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · {opening.time} CT · Online
            </p>
            <p className="opening__text">Meet the organizers, judges and sponsors, hear the keynote, get the prompts for all four tracks, and start building.</p>
            {event.links.devpost && (
              <a className="btn opening__cta" href={event.links.devpost} target="_blank" rel="noopener noreferrer">
                Join on Devpost <Icon name="arrowUpRight" size={16} />
              </a>
            )}
          </div>
        </div>

        {/* keynote speakers */}
        <h3 className="subsection-title schedule__sub reveal" id="speakers">
          Keynote <em className="accent">speakers</em>
        </h3>
        <ul className="speakers">
          {speakers.map((s) => (
            <li key={s.name} className="speaker reveal">
              <div className="speaker__photo">{s.photo ? <img src={s.photo} alt="" loading="lazy" /> : <span>{initials(s.name)}</span>}</div>
              <div>
                <h4 className="speaker__name">{s.name}</h4>
                <p className="speaker__role">{s.role}</p>
                <p className="speaker__talk">{s.talk}</p>
                {s.url && (
                  <a className="speaker__link" href={s.url} target="_blank" rel="noopener noreferrer">
                    LinkedIn <Icon name="arrowUpRight" size={13} />
                  </a>
                )}
              </div>
            </li>
          ))}
          <li className="speaker speaker--more reveal">
            <span className="speaker__photo"><span>+</span></span>
            <p>More speakers announced soon.</p>
          </li>
        </ul>

        {/* full timeline */}
        <h3 className="subsection-title schedule__sub reveal">
          Every <em className="accent">date</em>
          <span className="schedule__tz">All times {event.tz}</span>
        </h3>
        <ol className="timeline">
          {event.timeline.map((m) => {
            const past = new Date(m.end ? m.end + 'T23:59:00-05:00' : m.at) < now
            return (
              <li key={m.id} className={`timeline__row${m.key ? ' is-key' : ''}${past ? ' is-past' : ''}${m.id === nextId ? ' is-next' : ''}`}>
                <span className="timeline__date">
                  {fmt(m.date, { month: 'short', day: 'numeric' })}
                  {m.end && `–${fmt(m.end, { month: 'short', day: 'numeric' })}`}
                </span>
                <span className="timeline__time">{m.time}</span>
                <span className="timeline__what">
                  {m.label}
                  {m.id === nextId && <em className="timeline__next">Up next</em>}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
