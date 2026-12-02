import { useEffect, useState } from 'react'
import { event } from '../../content/event.js'
import { CT, date, when } from '../../content/time.js'

// Live countdown to the next milestone on the schedule.
function nextMilestone(now = Date.now()) {
  return event.timeline.find((m) => m.key && new Date(m.at) > now)
}

export default function Countdown({ className = '' }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const m = nextMilestone(now)
  if (!m) return null
  const left = new Date(m.at) - now
  const d = Math.floor(left / 864e5), h = Math.floor((left % 864e5) / 36e5), mi = Math.floor((left % 36e5) / 6e4), s = Math.floor((left % 6e4) / 1e3)
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div className={`cd ${className}`} role="timer" aria-live="off">
      <p className="cd__eyebrow">Until {m.label.toLowerCase()}</p>
      <div className="cd__digits">
        {[['days', d], ['hrs', pad(h)], ['min', pad(mi)], ['sec', pad(s)]].map(([u, v]) => (
          <span key={u} className="cd__unit">
            <strong>{v}</strong>
            <span>{u}</span>
          </span>
        ))}
      </div>
      <p className="cd__when">
        {date(m.at, CT, { weekday: 'short', month: 'short', day: 'numeric' })} · {when(m, CT)} CT
      </p>
    </div>
  )
}
