import { event } from '../../content/event.js'
import { speakers } from '../../content/resources.js'
import { CT, date, time, when } from '../../content/time.js'
import BigCalendar from '../fx/BigCalendar.jsx'
import Icon from '../ui/Icon.jsx'

const initials = (n) => n.split(' ').map((w) => w[0]).join('').slice(0, 2)

// Opens the contact form in the footer with a topic picked (the form listens for this event).
export const askContact = (topic) => () => window.dispatchEvent(new CustomEvent('contact:topic', { detail: topic }))

// Schedule: the opening ceremony + keynote speakers up top, then the whole season on a calendar.
export default function Schedule() {
  const opening = event.timeline.find((m) => m.id === 'opening')
  const workshop = event.timeline.find((m) => m.id === 'momen')
  return (
    <section id="schedule" className="section schedule">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">schedule</em>
        </h2>

        {/* opening ceremony */}
        <div className="opening reveal">
          <div className="opening__date" aria-hidden="true">
            <span>{date(opening.at, CT, { month: 'short' })}</span>
            <strong>{date(opening.at, CT, { day: 'numeric' })}</strong>
            <span>{date(opening.at, CT, { weekday: 'short' })}</span>
          </div>
          <div className="opening__body">
            <p className="opening__kicker">Opening ceremony</p>
            <h3 className="opening__title">Let’s get building.</h3>
            <p className="opening__meta">
              {date(opening.at, CT, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · {time(opening.at, CT)} CT · Online
            </p>
            <p className="opening__text">An introduction to Build Forward and the challenges, then Momen’s workshop and founder talk on building with AI + no-code ({when(workshop, CT)} CT). The build period opens the next morning.</p>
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

        {/* the whole season */}
        <h3 className="subsection-title schedule__sub reveal">
          Every <em className="accent">date</em>
        </h3>
        <BigCalendar />
      </div>
    </section>
  )
}
