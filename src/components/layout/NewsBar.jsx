import { useEffect, useMemo, useState } from 'react'
import { event } from '../../content/event.js'
import { speakers } from '../../content/resources.js'
import { CT, date, dayKey, time } from '../../content/time.js'
import Icon from '../ui/Icon.jsx'

// A thin strip across the very top: a news flash of what is next on the calendar, with the keynote speakers
// attached to the session they speak at. Rotates on its own; pauses on hover or focus; arrows step through.
// Clicking an item jumps to that day on the calendar.
const MAX = 6
const ROTATE_MS = 6000

const rel = (iso, now) => {
  const ms = new Date(iso) - now
  if (ms <= 0) return 'now'
  const d = Math.floor(ms / 864e5)
  if (d >= 1) return `in ${d} day${d === 1 ? '' : 's'}`
  const h = Math.floor(ms / 36e5)
  return h >= 1 ? `in ${h} hr${h === 1 ? '' : 's'}` : `in ${Math.max(1, Math.floor(ms / 6e4))} min`
}

export default function NewsBar() {
  const [now, setNow] = useState(() => Date.now())
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)

  const items = useMemo(
    () =>
      event.timeline
        .filter((m) => m.type !== 'phase' && new Date(m.until || m.at) > now)
        .slice(0, MAX)
        .map((m) => {
          const who = (m.speakers || []).map((n) => speakers.find((s) => s.name === n)).filter(Boolean)
          return { m, who }
        }),
    // recompute only when the next item rolls over
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [Math.floor(now / 6e4)],
  )

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (hold || reduce || items.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % items.length), ROTATE_MS)
    return () => clearInterval(t)
  }, [hold, reduce, items.length])

  if (!items.length) return null
  const cur = items[i % items.length]
  const { m, who } = cur
  const go = (e) => {
    window.dispatchEvent(new CustomEvent('cal:goto', { detail: dayKey(m.at, CT) }))
    document.getElementById('schedule')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    e.preventDefault()
  }
  const step = (d) => setI((x) => (x + d + items.length) % items.length)

  return (
    <div className="newsbar" role="region" aria-label="Upcoming dates" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="newsbar__inner">
        <span className="newsbar__tag">{i === 0 ? 'Next up' : 'Coming up'}</span>
        <a key={m.id} className="newsbar__item" href="#schedule" onClick={go} aria-live={hold ? 'off' : 'polite'}>
          {who.length > 0 && (
            <span className="newsbar__who">
              {who.map((s) => (s.photo ? <img key={s.name} src={s.photo} alt="" width="22" height="22" /> : <i key={s.name} aria-hidden="true">{s.name[0]}</i>))}
            </span>
          )}
          <strong>
            {who.length > 0 ? `Keynote: ${who.map((s) => s.name).join(', ')}` : m.label}
          </strong>
          {who.length > 0 && <span className="newsbar__sub">{who.map((s) => s.role).join(', ')}</span>}
          <span className="newsbar__when">
            {date(m.at, CT, { weekday: 'short', month: 'short', day: 'numeric' })} · {time(m.at, CT)} CT<span className="newsbar__rel"> · {rel(m.at, now)}</span>
          </span>
        </a>
        <div className="newsbar__ctl">
          <button type="button" onClick={() => step(-1)} aria-label="Previous date"><Icon name="arrowLeft" size={14} /></button>
          <span className="newsbar__count" aria-hidden="true">{(i % items.length) + 1}/{items.length}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next date"><Icon name="arrowRight" size={14} /></button>
        </div>
        <a className="newsbar__all" href="#schedule">Full schedule <Icon name="arrowRight" size={13} /></a>
      </div>
    </div>
  )
}
