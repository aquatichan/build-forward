import { useState } from 'react'
import { event } from '../../content/event.js'
import { speakers } from '../../content/resources.js'
import { CT, date, time } from '../../content/time.js'
import { askContact } from '../ui/askContact.js'
import Icon from '../ui/Icon.jsx'

const initials = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2)

const GROUPS = [
  { id: 'signup', name: 'Sign up' },
  { id: 'build', name: 'Build' },
  { id: 'results', name: 'Results' },
  { id: 'fellowship', name: 'Launch Fellowship', note: 'For winning teams' },
]

// Short zone name for one instant, so dates on either side of a clock change are labelled correctly.
const zoneAt = (iso) => new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(new Date(iso)).find((p) => p.type === 'timeZoneName')?.value || ''

function Timeline() {
  const [local, setLocal] = useState(false)
  const [now] = useState(() => Date.now())
  const tz = local ? undefined : CT
  return (
    <>
      <div className="tl__zone" role="group" aria-label="Time zone">
        <button type="button" aria-pressed={!local} className={local ? '' : 'is-on'} onClick={() => setLocal(false)}>Central time</button>
        <button type="button" aria-pressed={local} className={local ? 'is-on' : ''} onClick={() => setLocal(true)}>My time</button>
      </div>
      <div className="tl">
        {GROUPS.map((g) => (
          <div key={g.id} className="tl__group reveal">
            <h3>{g.name}{g.note && <span>{g.note}</span>}</h3>
            <ol>
              {event.timeline.filter((m) => m.group === g.id).map((m) => {
                const phase = m.type === 'phase'
                const past = new Date(m.until || m.at) < now
                return (
                  <li key={m.id} className={`is-${m.type}${past ? ' is-past' : ''}`}>
                    <time dateTime={m.at}>{date(m.at, tz)}{phase && ` – ${date(m.until, tz)}`}</time>
                    <span className="tl__what">
                      {m.label}
                      {m.type === 'optional' && <small>Optional</small>}
                      {m.note && <small>{m.note}</small>}
                    </span>
                    {!phase && (
                      <span className="tl__time">
                        {time(m.at, tz)}{m.until && ` – ${time(m.until, tz)}`} {local ? zoneAt(m.at) : 'CT'}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </>
  )
}

// Schedule: every date as one list, then the keynote speakers.
export default function Schedule() {
  return (
    <section id="schedule" className="section schedule">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">schedule</em>
        </h2>

        <Timeline />
        <p className="tl__after">After this season: Build Forward Global, our first worldwide event. Date to be announced.</p>
        {event.links.devpost && (
          <a className="btn" href={event.links.devpost} target="_blank" rel="noopener noreferrer">
            Join on Devpost <Icon name="arrowUpRight" size={16} />
          </a>
        )}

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
            <a href="#contact" onClick={askContact('Speak or host a workshop')} className="speaker__more-link">
              <span className="speaker__photo"><span>+</span></span>
              <div>
                <h4 className="speaker__name">Your talk here</h4>
                <p className="speaker__talk">More speakers announced soon. Want to give a keynote or host a workshop? Get in touch.</p>
                <span className="speaker__link">Pitch a talk <Icon name="arrowRight" size={13} /></span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
