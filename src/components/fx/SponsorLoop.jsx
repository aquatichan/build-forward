import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon.jsx'
import YCBadge, { YCMark } from '../ui/YC.jsx'

// A ribbon of sponsor & partner logos that drifts sideways under the Stories wall.
// Hover (or focus / tap) a logo: a preview card pops up above it. It stays while you move onto it, so its links are clickable.

export default function SponsorLoop({ sponsors }) {
  const [preview, setPreview] = useState(null) // { i, x, bottom }
  const wrapRef = useRef(null)
  const closeTimer = useRef(null)
  const run = [...sponsors, ...sponsors, ...sponsors]

  const cancelClose = () => clearTimeout(closeTimer.current)
  const closeSoon = () => {
    cancelClose()
    closeTimer.current = setTimeout(() => setPreview(null), 260)
  }
  useEffect(() => cancelClose, [])

  const spot = (i, e) => {
    const w = wrapRef.current.getBoundingClientRect()
    const b = e.currentTarget.getBoundingClientRect()
    return { i: i % sponsors.length, x: b.left + b.width / 2 - w.left, bottom: w.bottom - b.top }
  }
  const show = (i) => (e) => {
    cancelClose()
    setPreview(spot(i, e))
  }

  const card = (s) => (
    <>
      <div className="sloop__card-head">
        <img src={s.src} alt="" width="44" height="44" />
        <div>
          <strong>{s.name}</strong>
          <span>{s.note}</span>
        </div>
      </div>
      {s.yc && <YCBadge />}
      <p>{s.pitch || 'Details coming soon.'}</p>
      {s.provides && <p className="sloop__gives"><Icon name="gift" size={15} /> {s.provides}</p>}
      {s.url && (
        <a href={s.url} target="_blank" rel="noopener noreferrer">
          Visit {s.name} <Icon name="arrowUpRight" size={14} />
        </a>
      )}
    </>
  )

  const pv = preview && sponsors[preview.i]

  return (
    <div ref={wrapRef} className={`sloop${preview ? ' is-paused' : ''}`}>
      <div className="sloop__band" onPointerLeave={closeSoon}>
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
                    aria-label={`${sp.name}${sp.yc ? ', backed by Y Combinator' : ''}: show details`}
                  >
                    <img src={sp.src} alt="" width="40" height="40" />
                    <span>{sp.name}</span>
                    {sp.yc && <YCMark size={24} />}
                    <i aria-hidden="true">✦</i>
                  </button>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* hover preview: stays while the pointer is on it */}
      {pv && (
        <div
          className="sloop__card"
          role="dialog"
          aria-label={pv.name}
          style={{ '--x': `${preview.x}px`, '--b': `${preview.bottom}px`, '--c': pv.color }}
          onPointerEnter={cancelClose}
          onPointerLeave={closeSoon}
        >
          {card(pv)}
          <span className="sloop__wire" aria-hidden="true"><i /></span>
        </div>
      )}
    </div>
  )
}
