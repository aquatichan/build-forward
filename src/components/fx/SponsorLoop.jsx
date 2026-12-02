import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon.jsx'

// A ribbon of sponsor & partner logos that drifts sideways under the Stories wall.
// Hover a logo: a preview card pops up above it (it stays while you move onto it, so links are clickable).
// Click a logo (or the card's pin): the card stays. Pinned cards can be dragged anywhere and closed with ×,
// so several can sit open at once.
let uid = 0

export default function SponsorLoop({ sponsors }) {
  const [preview, setPreview] = useState(null) // { i, x, bottom }
  const [pins, setPins] = useState([]) // [{ id, i, x, bottom, dx, dy, z }]
  const wrapRef = useRef(null)
  const closeTimer = useRef(null)
  const zTop = useRef(10)
  const drag = useRef(null)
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
  const pin = (i) => (e) => {
    const p = spot(i, e)
    cancelClose()
    setPreview(null)
    setPins((cur) => {
      const have = cur.find((c) => c.i === p.i)
      zTop.current += 1
      if (have) return cur.map((c) => (c === have ? { ...c, z: zTop.current } : c))
      return [...cur, { ...p, id: ++uid, dx: 0, dy: 0, z: zTop.current }]
    })
  }
  const pinPreview = () => {
    if (!preview) return
    zTop.current += 1
    setPins((cur) => (cur.some((c) => c.i === preview.i) ? cur : [...cur, { ...preview, id: ++uid, dx: 0, dy: 0, z: zTop.current }]))
    setPreview(null)
  }
  const unpin = (id) => setPins((cur) => cur.filter((c) => c.id !== id))
  const raise = (id) => {
    zTop.current += 1
    setPins((cur) => cur.map((c) => (c.id === id ? { ...c, z: zTop.current } : c)))
  }

  const onDown = (c) => (e) => {
    if (e.target.closest('a, button')) return
    raise(c.id)
    drag.current = { id: c.id, sx: e.clientX, sy: e.clientY, dx: c.dx, dy: c.dy }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const dx = d.dx + e.clientX - d.sx
    const dy = d.dy + e.clientY - d.sy
    setPins((cur) => cur.map((c) => (c.id === d.id ? { ...c, dx, dy } : c)))
  }
  const onUp = () => { drag.current = null }

  const card = (s, extra) => (
    <>
      <div className="sloop__card-head">
        <img src={s.src} alt="" width="44" height="44" />
        <div>
          <strong>{s.name}</strong>
          <span>{s.note}</span>
        </div>
        {extra}
      </div>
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
  const pinned = (i) => pins.some((c) => c.i === i)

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
                    className={`sloop__item${pinned(i % sponsors.length) ? ' is-pinned' : ''}`}
                    tabIndex={half ? -1 : 0}
                    onPointerEnter={show(i)}
                    onFocus={show(i)}
                    onClick={pin(i)}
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

      {/* hover preview: stays while the pointer is on it */}
      {pv && !pinned(preview.i) && (
        <div
          className="sloop__card"
          role="dialog"
          aria-label={pv.name}
          style={{ '--x': `${preview.x}px`, '--b': `${preview.bottom}px`, '--c': pv.color }}
          onPointerEnter={cancelClose}
          onPointerLeave={closeSoon}
        >
          {card(pv, <button type="button" className="sloop__pin" onClick={pinPreview} aria-label={`Keep ${pv.name} open`} title="Keep open">Pin</button>)}
          <p className="sloop__hint">Click the logo to keep this open, then drag it anywhere.</p>
          <span className="sloop__wire" aria-hidden="true"><i /></span>
        </div>
      )}

      {/* pinned, draggable cards */}
      {pins.map((c) => {
        const s = sponsors[c.i]
        return (
          <div
            key={c.id}
            className="sloop__card is-pinned"
            role="dialog"
            aria-label={`${s.name} (pinned)`}
            style={{ '--x': `${c.x}px`, '--b': `${c.bottom}px`, '--c': s.color, '--dx': `${c.dx}px`, '--dy': `${c.dy}px`, zIndex: c.z }}
            onPointerDown={onDown(c)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            {card(s, <button type="button" className="sloop__x" onClick={() => unpin(c.id)} aria-label={`Close ${s.name}`}>×</button>)}
            {!c.dx && !c.dy && <span className="sloop__wire" aria-hidden="true"><i /></span>}
          </div>
        )
      })}
    </div>
  )
}
