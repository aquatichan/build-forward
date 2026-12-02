import { useRef, useState } from 'react'
import Icon from '../ui/Icon.jsx'

// A curved ribbon of sponsor & partner logos that drifts sideways under the Stories wall.
// Hover (or focus) a logo: the ribbon pauses and a card pops up above it, joined by a node + line,
// with a few sentences and links. Touch: tap to open, tap again or elsewhere to close.
export default function SponsorLoop({ sponsors }) {
  const [open, setOpen] = useState(null) // { i, x }
  const wrapRef = useRef(null)
  const run = [...sponsors, ...sponsors, ...sponsors]

  const show = (i) => (e) => {
    const w = wrapRef.current.getBoundingClientRect()
    const b = e.currentTarget.getBoundingClientRect()
    setOpen({ i: i % sponsors.length, x: b.left + b.width / 2 - w.left, top: b.top - w.top })
  }
  const s = open && sponsors[open.i]

  return (
    <div ref={wrapRef} className={`sloop${open ? ' is-paused' : ''}`} onPointerLeave={() => setOpen(null)}>
      <div className="sloop__band">
        <span className="sloop__label">Sponsors &amp; partners</span>
        <div className="sloop__viewport">
          <ul className="sloop__track">
            {[0, 1].map((half) => (
              <li key={half} className="sloop__run" aria-hidden={half === 1 || undefined}>
                {run.map((sp, i) => (
                  <button
                    key={i}
                    type="button"
                    className="sloop__item"
                    tabIndex={half ? -1 : 0}
                    onPointerEnter={show(i)}
                    onFocus={show(i)}
                    onClick={show(i)}
                    aria-label={`${sp.name}: show details`}
                  >
                    <img src={sp.src} alt="" width="40" height="40" />
                    <span>{sp.name}</span>
                    <i aria-hidden="true">✦</i>
                  </button>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {s && (
        <div className="sloop__card" role="dialog" aria-label={s.name} style={{ '--x': `${open.x}px`, '--c': s.color }} onPointerEnter={() => setOpen(open)}>
          <div className="sloop__card-head">
            <img src={s.src} alt="" width="44" height="44" />
            <div>
              <strong>{s.name}</strong>
              <span>{s.note}</span>
            </div>
          </div>
          <p>{s.pitch || 'Details coming soon.'}</p>
          {s.provides && <p className="sloop__gives"><Icon name="gift" size={15} /> {s.provides}</p>}
          {s.url && (
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              Visit {s.name} <Icon name="arrowUpRight" size={14} />
            </a>
          )}
          <span className="sloop__wire" aria-hidden="true"><i /></span>
        </div>
      )}
    </div>
  )
}
