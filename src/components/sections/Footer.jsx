import { lazy, useEffect, useRef, useState } from 'react'
import { event, primaryCta } from '../../content/event.js'
import { HEADER_NAV } from '../../content/nav.js'
import WhenNear from '../ui/WhenNear.jsx'
import Icon from '../ui/Icon.jsx'
import BrandIcon from '../ui/BrandIcon.jsx'
import { useNow } from '../../hooks/useNow.js'

const TearTicket = lazy(() => import('../bits/TearTicket.jsx'))

const TOPICS = ['General question', 'Join as a student', 'Partner as a nonprofit', 'Sponsor Build Forward', 'Speak or host a workshop', 'Judge or mentor']

function Ticket({ onTear }) {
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
      ariaLabel="Tear off the stub to join the interest list"
      stub={
        <div className="ticket__stub">
          <Icon name="scissors" size={22} />
          <span className="display">Join</span>
          <span className="label">Tear here</span>
        </div>
      }
    >
      <div className="ticket__body">
        <span className="label ticket__admit">Admit one builder</span>
        <span className="display ticket__name">
          <span className="hl-teal">Build Forward</span>
          <br />
          Season one
        </span>
        <span className="label ticket__meta">Opens Jan 24, 2027 · Build until Mar 27</span>
      </div>
    </TearTicket>
  )
}

// Contact form: no backend, so it opens the visitor's email app with everything filled in.
function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [sent, setSent] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const on = (e) => {
      if (TOPICS.includes(e.detail)) setTopic(e.detail)
      setTimeout(() => ref.current?.querySelector('input')?.focus({ preventScroll: true }), 500)
    }
    window.addEventListener('contact:topic', on)
    return () => window.removeEventListener('contact:topic', on)
  }, [])
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n${f.get('name')}${f.get('org') ? ` · ${f.get('org')}` : ''}\n${f.get('email')}`
    window.location.href = `mailto:${event.links.contactEmails.join(',')}?subject=${encodeURIComponent(`[Build Forward] ${topic}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <form ref={ref} id="contact" className="cform px" onSubmit={submit}>
      <h3 className="cform__title">Get in touch</h3>
      <div className="cform__topics" role="radiogroup" aria-label="Topic">
        {TOPICS.map((t) => (
          <button key={t} type="button" role="radio" aria-checked={t === topic} className={t === topic ? 'is-on' : ''} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      <div className="cform__row">
        <label><span>Name</span><input name="name" required autoComplete="name" /></label>
        <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label><span>School or organization <i>(optional)</i></span><input name="org" autoComplete="organization" /></label>
      <label><span>Message</span><textarea name="message" rows="4" required /></label>
      <div className="cform__foot">
        <button type="submit" className="cform__send">Send <Icon name="arrowRight" size={16} /></button>
        <p>{sent ? 'Your email app should open with the message ready to send.' : <>Or email {event.links.contactEmails.map((m, i) => <span key={m}>{i ? ' or ' : ''}<a href={`mailto:${m}`}>{m}</a></span>)}</>}</p>
      </div>
    </form>
  )
}

// A live feed in our own frame. The header link still works if the network or a blocker stops the embed.
function Embed({ id, src, title }) {
  const s = event.socials.find((x) => x.id === id)
  return (
    <div className={`embed embed--${id} px`} style={{ '--c': s.color }}>
      <a className="embed__bar" href={s.url} target="_blank" rel="noopener noreferrer">
        <BrandIcon name={id} size={20} color="#fff" /> <strong>{s.name}</strong> <Icon name="arrowUpRight" size={16} />
      </a>
      <WhenNear className="embed__body" margin="50% 0px"><iframe src={src} title={title} loading="lazy" /></WhenNear>
    </div>
  )
}

export default function Footer() {
  const year = new Date(useNow(3600000)).getFullYear()
  const cta = primaryCta()
  const [torn, setTorn] = useState(false)
  const joinRef = useRef(null)
  const onTear = () => {
    setTorn(true)
    setTimeout(() => joinRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
  }
  return (
    <footer id="footer" className="site-footer">
      {/* follow the build */}
      <div className="section__inner follow">
        <div className="follow__head">
          <h2 className="section-title follow__title">Follow the <em className="accent">build</em></h2>
          <p>Announcements, behind-the-scenes and teammates, as they happen.</p>
        </div>
        <div className="follow__wall">
          <Embed id="instagram" src={`https://www.instagram.com/${event.embeds.instagram}/embed/`} title="Build Forward on Instagram" />
          <Embed id="linkedin" src={`https://www.linkedin.com/embed/feed/update/${event.embeds.linkedinPost}`} title="Latest from Build Forward on LinkedIn" />
          <ul className="follow__list">
            {event.socials.filter((s) => s.id === 'discord' || s.id === 'tiktok').map((s) => (
              <li key={s.id}>
                <a className="follow__card px" href={s.url} target="_blank" rel="noopener noreferrer" style={{ '--c': s.color }}>
                  <BrandIcon name={s.id} size={44} color="#fff" />
                  <span className="follow__text"><strong>{s.name}</strong><span>{s.handle}</span></span>
                  <Icon name="arrowUpRight" size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div id="join" className="section__inner join">
        <div className="join__copy">
          <h2 className="section-title join__title">
            Bring an idea. Find your team. <em className="accent accent--yellow">Build Forward.</em>
          </h2>
          <p className="lede">Tear the stub to claim your spot on the interest list.</p>
          <WhenNear className="join__ticket" fallback={<div className="join__ticket-ph" />}>
            <Ticket onTear={onTear} />
          </WhenNear>
          {torn && (
            <div ref={joinRef} className="reveal-form">
              <div className="reveal-form__head">
                <span className="reveal-form__icon"><BrandIcon name="googleforms" size={24} color="#fff" /></span>
                <div>
                  <strong>You&rsquo;re in. One last step.</strong>
                  <span>Fill this in and we&rsquo;ll email you when registration opens.</span>
                </div>
                <a href={cta.href} target="_blank" rel="noopener noreferrer">Open in new tab <Icon name="arrowUpRight" size={14} /></a>
              </div>
              <iframe title="Build Forward interest list" src={event.links.updatesEmbed} loading="lazy" />
            </div>
          )}
        </div>

        <div className="join__side">
          <ContactForm />
        </div>
      </div>

      <div className="section__inner footbar">
        <img src="/brand/bf-logo-t.png" alt="Build Forward" width="1309" height="441" loading="lazy" className="footbar__logo" />
        <nav className="footbar__nav" aria-label="Footer">
          {HEADER_NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <div className="footbar__social">
          {event.socials.map((x) => (
            <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.name}><BrandIcon name={x.id} size={18} color="currentColor" /></a>
          ))}
        </div>
      </div>
      <div className="section__inner footbar__fine">
        <span>&copy; {year} Build Forward</span>
        <span>{event.links.contactEmails.map((m, i) => <span key={m}>{i ? ' · ' : ''}<a href={`mailto:${m}`}>{m}</a></span>)}</span>
      </div>
    </footer>
  )
}
