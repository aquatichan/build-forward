import { lazy, useState } from 'react'
import { event, primaryCta } from '../../content/event.js'
import { NAV } from '../../content/nav.js'
import WhenNear from '../ui/WhenNear.jsx'
import Icon from '../ui/Icon.jsx'
import CountdownCalendar from '../fx/CountdownCalendar.jsx'

const TearTicket = lazy(() => import('../bits/TearTicket.jsx'))

// The end of the page is its last impression (peak-end): tear the ticket to get updates.
function Ticket({ cta, onTear }) {
  return (
    <TearTicket
      width={520}
      height={230}
      stubSize={150}
      radius={14}
      background="#ffffff"
      stubBackground="#5b2bff"
      color="#ffffff"
      borderColor="rgb(0 163 175 / 0.6)"
      rotate={-3}
      onTear={onTear}
      ariaLabel={`Tear off the stub: ${cta.label}`}
      stub={
        <div className="ticket__stub">
          <Icon name="scissors" size={22} />
          <span className="display">{cta.label}</span>
          <span className="label">Tear here</span>
        </div>
      }
    >
      <div className="ticket__body">
        <span className="label ticket__admit">Admit one builder</span>
        <span className="display ticket__name">
          <span className="hl-teal">Build Forward</span>
        </span>
        <span className="label ticket__meta">Opens Feb 6, 2027 · Build for 7 weeks</span>
      </div>
    </TearTicket>
  )
}

export default function Footer() {
  const cta = primaryCta()
  const [torn, setTorn] = useState(false)
  const onTear = () => {
    setTorn(true)
    if (cta.href) window.open(cta.href, '_blank', 'noopener')
  }
  return (
    <>
    <footer id="footer" className="site-footer">
      <div id="join" className="section__inner join">
        <div className="join__copy">
          <h2 className="section-title join__title">
            Bring an idea. Find your team. <em className="accent accent--yellow">Build Forward.</em>
          </h2>
          <p className="lede">
            Tear the stub to get updates: kickoff dates, the official rules and how to register.
          </p>
          <p className="label join__status" aria-live="polite">
            {torn
              ? cta.href
                ? 'Opened the form in a new tab.'
                : 'Torn! The sign-up form isn’t open yet, so check back here soon.'
              : cta.href
                ? ''
                : 'Sign-up link coming soon'}
          </p>
          <WhenNear className="join__ticket" fallback={<div className="join__ticket-ph" />}>
            <Ticket cta={cta} onTear={onTear} />
          </WhenNear>
        </div>

        <CountdownCalendar />


      </div>

      <div className="section__inner site-footer__grid">
        <div className="site-footer__brand">
          <img src="/brand/bf-logo-t.png" alt="Build Forward" width="1309" height="441" loading="lazy" className="site-footer__bf" />
        </div>
        <nav aria-label="Footer">
          <p className="label site-footer__h">Explore</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label site-footer__h">Contact</p>
          {event.links.contactEmails.length ? (
            <ul>
              {event.links.contactEmails.map((m) => (
                <li key={m}><a href={`mailto:${m}`}>{m}</a></li>
              ))}
            </ul>
          ) : (
            <p className="site-footer__muted">Contact details coming soon.</p>
          )}
        </div>
        <div>
          <p className="label site-footer__h">Follow</p>
          <ul>
            {[...(event.links.devpost ? [{ name: 'Devpost', url: event.links.devpost }] : []), ...event.socials].map((x) => (
              <li key={x.name}>
                <a href={x.url} target="_blank" rel="noopener noreferrer">
                  {x.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
    </>
  )
}
