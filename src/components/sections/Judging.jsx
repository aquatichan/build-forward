import { useState } from 'react'
import { event } from '../../content/event.js'
import { judging } from '../../content/judging.js'
import { CT, date, when } from '../../content/time.js'
import BrandIcon from '../ui/BrandIcon.jsx'
import Icon from '../ui/Icon.jsx'

const ytId = (url) => url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1]
const HOSTS = [
  { id: 'vercel', name: 'Vercel', url: 'https://vercel.com/' },
  { id: 'netlify', name: 'Netlify', url: 'https://www.netlify.com/' },
  { id: 'firebase', name: 'Firebase', url: 'https://firebase.google.com/' },
  { id: 'render', name: 'Render', url: 'https://render.com/' },
  { id: 'github', name: 'GitHub Pages', url: 'https://pages.github.com/' },
]

function PitchPlayer() {
  const v = judging.pitchVideo
  const id = v && ytId(v.url)
  if (!id)
    return (
      <div className="pitch__empty">
        <BrandIcon name="youtube" size={44} />
        <p>Example pitch video coming soon.</p>
      </div>
    )
  return (
    <div className="pitch">
      <p className="pitch__label">Example pitch · {v.title}</p>
      <div className="pitch__frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`}
          title={`${v.title}, example pitch video`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  )
}

function SubmitChecklist() {
  const [done, setDone] = useState(() => new Set())
  const toggle = (id) => setDone((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const pct = Math.round((done.size / judging.checklist.length) * 100)
  return (
    <div className="launch">
      <div className="launch__meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
      <ul className="launch__list">
        {judging.checklist.map((n) => (
          <li key={n.id}>
            <label className={done.has(n.id) ? 'is-done' : ''}>
              <input type="checkbox" checked={done.has(n.id)} onChange={() => toggle(n.id)} />
              <span className="launch__box" aria-hidden="true"><Icon name="check" size={14} strokeWidth={3} /></span>
              <span><strong>{n.label}</strong></span>
            </label>
          </li>
        ))}
      </ul>
      <p className="launch__note">{done.size ? `${done.size} of ${judging.checklist.length} checked` : 'Run through this before you hit submit.'}</p>
    </div>
  )
}

function CriteriaDial() {
  const [on, setOn] = useState(0)
  const c = judging.criteria[on]
  const n = judging.criteria.length
  return (
    <div className="dial">
      <div className="dial__wheel" role="tablist" aria-label="Judging criteria">
        <svg viewBox="-120 -120 240 240" aria-hidden="true">
          {judging.criteria.map((_, i) => {
            const a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + 0.03, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - 0.03
            const r0 = 70, r1 = i === on ? 116 : 108
            const p = (r, a) => `${r * Math.cos(a)} ${r * Math.sin(a)}`
            return <path key={i} className={`dial__seg${i === on ? ' is-on' : ''}`} d={`M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`} onPointerEnter={() => setOn(i)} onClick={() => setOn(i)} />
          })}
        </svg>
        {judging.criteria.map((x, i) => {
          const a = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2
          return (
            <button key={x.name} type="button" role="tab" aria-label={x.name} aria-selected={i === on} className={`dial__label${i === on ? ' is-on' : ''}`} style={{ left: `${50 + 37.5 * Math.cos(a)}%`, top: `${50 + 37.5 * Math.sin(a)}%` }} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <Icon name={x.icon} size={20} strokeWidth={1.75} />
            </button>
          )
        })}
        <div className="dial__hub"><strong>{String(on + 1).padStart(2, '0')}</strong><span>of {String(n).padStart(2, '0')}</span></div>
      </div>
      <div key={c.name} className="dial__panel" role="tabpanel" aria-live="polite">
        <span className="dial__eyebrow">Criterion {on + 1}</span>
        <h4 className="dial__name">{c.name}</h4>
        <p className="dial__q">{c.q}</p>
        <div className="dial__strong"><span>Strong projects</span><p>{c.strong}</p></div>
        <div className="dial__asks">
          <span>Judges might ask</span>
          <ul>{c.asks.map((a) => <li key={a}>&ldquo;{a}&rdquo;</li>)}</ul>
        </div>
      </div>
    </div>
  )
}

// Judging: four deliverables due on one deadline, then what judges look for.
export default function Judging() {
  const due = event.timeline.find((m) => m.id === judging.deadlineId)
  return (
    <section id="judging" className="section judging">
      <div className="section__inner">
        <div className="judging__head reveal">
          <h2 className="section-title">
            What you <em className="accent">submit</em>
          </h2>
          <p className="judging__due">
            <Icon name="calendar" size={16} /> Due {date(due.at, CT, { weekday: 'long', month: 'long', day: 'numeric' })}, {when(due, CT)} CT
          </p>
        </div>

        <div className="dlv">
          <article className="dlv__card dlv--repo reveal">
            <span className="dlv__n">01</span>
            <BrandIcon name="github" size={40} color="currentColor" className="dlv__logo" />
            <h3>Code repository</h3>
            <p>A link to your code. Public, or shared with the judges.</p>
            <div className="dlv__url"><span className="dlv__lock"><Icon name="code" size={14} /></span>github.com/<b>your-team</b>/<b>your-project</b><em>Judges can open</em></div>
          </article>

          <article className="dlv__card dlv--demo reveal">
            <span className="dlv__n">02</span>
            <h3>Working demo</h3>
            <p>A live site, app, notebook or other prototype link the judges can open.</p>
            <ul className="dlv__hosts">
              {HOSTS.map((h) => (
                <li key={h.id}><a href={h.url} target="_blank" rel="noopener noreferrer"><BrandIcon name={h.id} size={22} />{h.name}</a></li>
              ))}
            </ul>
          </article>

          <article className="dlv__card dlv--video reveal">
            <span className="dlv__n">03</span>
            <div className="dlv__video-head">
              <BrandIcon name="youtube" size={34} />
              <div>
                <h3>2–3 minute demo video</h3>
                <p>Show the problem, your solution and who it helps. It should play without a download.</p>
              </div>
            </div>
            <PitchPlayer />
          </article>

          <article className="dlv__card dlv--launch reveal">
            <span className="dlv__n">04</span>
            <h3>Written summary</h3>
            <p>One page on the nonprofit’s problem and the impact you expect. Also include your roster, chosen challenge, AI tool disclosure and credits for outside assets (<a href="#rulebook">rulebook §5</a>).</p>
            <SubmitChecklist />
          </article>
        </div>
        <h3 className="subsection-title judging__rubric-title reveal">
          What judges <em className="accent">look for</em>
        </h3>
        <p className="lede">Four criteria, weighted equally at 25% each.</p>
        <CriteriaDial />
      </div>
    </section>
  )
}
