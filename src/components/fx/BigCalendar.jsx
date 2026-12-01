import { useMemo, useState } from 'react'
import { event } from '../../content/event.js'
import { CT, dayKey, date, when, zoneName } from '../../content/time.js'
import Icon from '../ui/Icon.jsx'

// Notion-style month calendar for the season. Every event sits on its day as a pill (time + name);
// multi-day phases run as one bar across the days they cover. Days tint darker the more happens on them.
// Times show in Central (default) or the viewer's local zone, from the toggle on the right.

export const TYPES = {
  open: { label: 'Opens', color: '#2f9e5b' },
  live: { label: 'Live session', color: '#2563ff' },
  optional: { label: 'Optional session', color: '#00a3af' },
  deadline: { label: 'Deadline', color: '#e0445a' },
  result: { label: 'Results', color: '#f0a400' },
  phase: { label: 'Phase', color: '#7a1cff' },
}
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const key = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
const addDays = (k, n) => {
  const [y, m, d] = k.split('-').map(Number)
  const t = new Date(Date.UTC(y, m - 1, d + n))
  return key(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())
}

export default function BigCalendar() {
  const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone
  const [local, setLocal] = useState(false)
  const tz = local ? undefined : CT
  const now = Date.now()

  // which events land on which day (in the chosen zone)
  const byDay = useMemo(() => {
    const map = {}
    const push = (k, v) => (map[k] ||= []).push(v)
    for (const m of event.timeline) {
      if (m.type === 'phase') {
        const s = dayKey(m.at, tz), e = dayKey(m.until, tz)
        for (let k = s, i = 0; k <= e && i < 120; k = addDays(k, 1), i++) push(k, { ...m, span: k === s ? 'start' : k === e ? 'end' : 'mid' })
      } else push(dayKey(m.at, tz), m)
    }
    for (const k in map) map[k].sort((a, b) => (a.type === 'phase') === (b.type === 'phase') ? new Date(a.at) - new Date(b.at) : a.type === 'phase' ? -1 : 1)
    return map
  }, [tz])

  const first = event.timeline[0].at, last = event.timeline[event.timeline.length - 1].until
  const startKey = dayKey(event.timeline.find((m) => new Date(m.until || m.at) > now)?.at || first, CT)
  const [ym, setYm] = useState(() => startKey.slice(0, 7))
  const [sel, setSel] = useState(startKey)
  const [y, mo] = ym.split('-').map(Number)
  const minYm = dayKey(first, CT).slice(0, 7), maxYm = dayKey(last, CT).slice(0, 7)
  const go = (d) => {
    const t = new Date(Date.UTC(y, mo - 1 + d, 1))
    const n = `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}`
    if (n >= minYm && n <= maxYm) setYm(n)
  }

  // 6x7 grid including the tail of the previous month and the head of the next
  const lead = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay()
  const firstKey = key(y, mo - 1, 1)
  const cells = Array.from({ length: 42 }, (_, i) => addDays(firstKey, i - lead))
  const rows = cells.slice(35).every((k) => k.slice(0, 7) !== ym) ? cells.slice(0, 35) : cells
  const today = dayKey(new Date().toISOString(), tz)
  const label = new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  const selEvents = (byDay[sel] || [])
  const monthEvents = event.timeline.filter((m) => dayKey(m.at, tz).slice(0, 7) === ym || (m.until && dayKey(m.until, tz).slice(0, 7) === ym))

  return (
    <div className="bcal">
      <div className="bcal__bar">
        <div className="bcal__nav">
          <button type="button" onClick={() => go(-1)} disabled={ym <= minYm} aria-label="Previous month"><Icon name="arrowLeft" size={16} /></button>
          <h4 className="bcal__month" aria-live="polite">{label}</h4>
          <button type="button" onClick={() => go(1)} disabled={ym >= maxYm} aria-label="Next month"><Icon name="arrowRight" size={16} /></button>
          <button type="button" className="bcal__today" onClick={() => { setYm(startKey.slice(0, 7)); setSel(startKey) }}>Up next</button>
        </div>
        <label className="bcal__tz">
          <span className={!local ? 'is-on' : ''}>Central ({zoneName(CT)})</span>
          <input type="checkbox" role="switch" checked={local} onChange={(e) => setLocal(e.target.checked)} aria-label="Show times in my local time zone" />
          <i aria-hidden="true" />
          <span className={local ? 'is-on' : ''}>My time ({zoneName(localTz)})</span>
        </label>
      </div>

      <div className="bcal__grid" role="grid" aria-label={label}>
        {WD.map((w) => <span key={w} className="bcal__wd" role="columnheader">{w}</span>)}
        {rows.map((k, i) => {
          const list = byDay[k] || []
          const heat = Math.min(3, list.filter((m) => m.type !== 'phase').length + (list.some((m) => m.type === 'phase') ? 0.5 : 0))
          const out = k.slice(0, 7) !== ym
          const rowStart = i % 7 === 0
          return (
            <button
              key={k}
              type="button"
              role="gridcell"
              className={`bcal__day${out ? ' is-out' : ''}${k === today ? ' is-today' : ''}${k === sel ? ' is-sel' : ''}${k < today ? ' is-past' : ''}`}
              data-heat={Math.ceil(heat)}
              onClick={() => setSel(k)}
              aria-label={`${k}${list.length ? `, ${list.map((m) => m.label).join(', ')}` : ', nothing scheduled'}`}
            >
              <span className="bcal__num">{Number(k.slice(8))}</span>
              {list.map((m) =>
                m.type === 'phase' ? (
                  <span key={m.id} className={`bcal__bar-pill is-${m.span}`} style={{ '--c': TYPES.phase.color }} title={`${m.label} · ${when(m, tz)}`}>
                    {(m.span === 'start' || rowStart) && <span>{m.label}</span>}
                  </span>
                ) : (
                  <span key={m.id} className="bcal__pill" style={{ '--c': TYPES[m.type].color }} title={`${m.label} · ${when(m, tz)}`}>
                    <b>{when(m, tz).split(' – ')[0]}</b> {m.label}
                  </span>
                ),
              )}
            </button>
          )
        })}
      </div>

      <div className="bcal__foot">
        <div className="bcal__detail" aria-live="polite">
          <p className="bcal__detail-date">{new Date(sel + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })}</p>
          {selEvents.length ? (
            <ul>
              {selEvents.map((m) => (
                <li key={m.id} style={{ '--c': TYPES[m.type].color }}>
                  <span className="bcal__detail-type">{TYPES[m.type].label}</span>
                  <strong>{m.label}</strong>
                  <span>{when(m, tz)} {local ? zoneName(localTz) : 'CT'}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="bcal__empty">Nothing scheduled. Pick a highlighted day.</p>
          )}
        </div>
        <ul className="bcal__legend">
          {Object.entries(TYPES).map(([t, v]) => (
            <li key={t} style={{ '--c': v.color }}>{v.label}</li>
          ))}
        </ul>
      </div>

      {/* small screens: the month as a list */}
      <ol className="bcal__agenda">
        {monthEvents.map((m) => (
          <li key={m.id} style={{ '--c': TYPES[m.type].color }}>
            <span className="bcal__agenda-date">{m.type === 'phase' ? `${date(m.at, tz)} – ${date(m.until, tz)}` : date(m.at, tz, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            <strong>{m.label}</strong>
            {m.type !== 'phase' && <span>{when(m, tz)}</span>}
          </li>
        ))}
        {!monthEvents.length && <li className="bcal__empty">Nothing this month.</li>}
      </ol>
    </div>
  )
}
