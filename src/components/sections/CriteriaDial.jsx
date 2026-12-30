import { useRef, useState } from 'react'
import { judging } from '../../content/judging.js'
import Icon from '../ui/Icon.jsx'

const N = judging.criteria.length
const STEP = 360 / N
const TICKS = 48
const wrap = (i) => ((i % N) + N) % N
const R = (a) => (a * Math.PI) / 180
// rounded so the prerendered markup and the browser agree on every digit
const pt = (r, a) => `${(r * Math.sin(R(a))).toFixed(2)} ${(-r * Math.cos(R(a))).toFixed(2)}`

// A knob you turn to each criterion. The ring lights a quarter at a time because each one is worth 25%.
export default function CriteriaDial() {
  const [angle, setAngle] = useState(STEP / 2) // degrees clockwise from the top; not wrapped, so it always turns the short way
  const [held, setHeld] = useState(false)
  const knob = useRef(null)
  const last = useRef(0)
  const tabs = useRef([])
  const on = wrap(Math.floor(angle / STEP))
  const c = judging.criteria[on]

  const turnTo = (i) => setAngle((a) => {
    const d = (((i * STEP + STEP / 2 - a) % 360) + 540) % 360 - 180
    return a + d
  })
  const pointer = (e) => {
    const b = knob.current.getBoundingClientRect()
    return (Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) * 180) / Math.PI
  }
  const down = (e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = pointer(e); setHeld(true) }
  const move = (e) => {
    if (!held) return
    const p = pointer(e), d = ((p - last.current + 540) % 360) - 180
    last.current = p
    setAngle((a) => a + d)
  }
  const up = () => { if (!held) return; setHeld(false); setAngle((a) => Math.floor(a / STEP) * STEP + STEP / 2) }
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const i = wrap(on + d)
    turnTo(i)
    tabs.current[i]?.focus()
  }

  return (
    <div className="knob px">
      <div className="knob__set" role="tablist" aria-label="Judging criteria" onKeyDown={onKey}>
        {judging.criteria.map((x, i) => (
          <button key={x.name} ref={(el) => (tabs.current[i] = el)} type="button" role="tab" id={`crit-${i}`} aria-controls="crit-panel" aria-selected={i === on} aria-label={x.name} tabIndex={i === on ? 0 : -1} className={`knob__tab knob__tab--${i}`} onClick={() => turnTo(i)}>
            <Icon name={x.icon} size={18} /> {x.short}
          </button>
        ))}
        <div className="knob__wheel" ref={knob} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-held={held || undefined}>
          <svg className="knob__ring" viewBox="-150 -150 300 300" aria-hidden="true">
            {Array.from({ length: TICKS }, (_, k) => {
              const a = ((k + 0.5) / TICKS) * 360
              return <rect key={k} x={-4} y={-146} width={8} height={18} transform={`rotate(${a})`} className={Math.floor(a / STEP) === on ? 'is-lit' : ''} style={{ '--k': k % (TICKS / N) }} />
            })}
          </svg>
          <div className="knob__well" />
          <div className="knob__body" style={{ rotate: `${angle}deg` }}>
            <svg viewBox="-100 -100 200 200" aria-hidden="true">
              {/* knurled edge */}
              {Array.from({ length: 72 }, (_, k) => <path key={k} d={`M${pt(90, k * 5)} L${pt(99, k * 5)}`} className="knob__knurl" />)}
              {/* pointer: the chevron from the logo */}
              <path d="M-13 -72 L0 -86 L13 -72 L13 -62 L0 -76 L-13 -62Z M-13 -58 L0 -72 L13 -58 L13 -48 L0 -62 L-13 -48Z" className="knob__mark" />
            </svg>
          </div>
          <div className="knob__cap"><strong>{100 / N}%</strong><span>of the score</span></div>
        </div>
      </div>

      <div key={c.name} className="knob__panel" role="tabpanel" id="crit-panel" aria-labelledby={`crit-${on}`}>
        <h4 className="knob__name">{c.name}</h4>
        <p className="knob__q">{c.q}</p>
        <dl className="knob__read">
          <div><dt>Strong projects</dt><dd>{c.strong}</dd></div>
          <div><dt>Judges might ask</dt><dd><ul>{c.asks.map((a) => <li key={a}>{a}</li>)}</ul></dd></div>
        </dl>
      </div>
    </div>
  )
}
