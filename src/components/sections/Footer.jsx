import { useEffect, useRef, useState } from 'react'
import { event, primaryCta } from '../../content/event.js'
import { NAV } from '../../content/nav.js'
import Icon from '../ui/Icon.jsx'
import BrandIcon from '../ui/BrandIcon.jsx'

const TOPICS = ['General question', 'Join as a student', 'Partner as a nonprofit', 'Sponsor Build Forward', 'Speak or host a workshop', 'Judge or mentor']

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
    <form ref={ref} id="contact" className="cform" onSubmit={submit}>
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

export default function Footer() {
  const cta = primaryCta()
  return (
    <footer id="footer" className="site-footer">
      <div id="join" className="section__inner join">
        <div className="join__copy">
          <h2 className="section-title join__title">
            Bring an idea. Find your team. <em className="accent accent--yellow">Build Forward.</em>
          </h2>
          <p className="lede">Join the interest list and we&rsquo;ll email you when registration opens.</p>
          <a className="btn join__cta" href={cta.href} target="_blank" rel="noopener noreferrer">
            {cta.label} <Icon name="arrowUpRight" size={18} />
          </a>
        </div>

        <div className="join__side">
          <ContactForm />
        </div>
      </div>

      <div className="section__inner footbar">
        <img src="/brand/bf-logo-t.png" alt="Build Forward" width="1309" height="441" loading="lazy" className="footbar__logo" />
        <nav className="footbar__nav" aria-label="Footer">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <div className="footbar__social">
          {event.socials.map((x) => (
            <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.name}><BrandIcon name={x.id} size={18} color="currentColor" /></a>
          ))}
        </div>
      </div>
      <div className="section__inner footbar__fine">
        <span>&copy; {new Date().getFullYear()} Build Forward</span>
      </div>
    </footer>
  )
}
