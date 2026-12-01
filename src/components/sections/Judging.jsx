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
  const vids = judging.pitchVideos.map((v) => ({ ...v, id: ytId(v.url) })).filter((v) => v.id)
  const [i, setI] = useState(0)
  if (!vids.length)
    return (
      <div className="pitch__empty">
        <BrandIcon name="youtube" size={44} />
        <p>Example pitch videos coming soon.</p>
      </div>
    )
  const v = vids[i]
  return (
    <div className="pitch">
      <label className="pitch__select">
        <span>Example pitch</span>
        <select value={i} onChange={(e) => setI(Number(e.target.value))}>
          {vids.map((x, k) => <option key={x.id} value={k}>{x.title}{x.sub ? ` · ${x.sub}` : ''}</option>)}
        </select>
        <Icon name="arrowRight" size={14} />
      </label>
      <div className="pitch__frame">
        <iframe
          key={v.id}
          src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1`}
          title={`${v.title} pitch video`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  )
}

function LaunchChecklist() {
  const [done, setDone] = useState(() => new Set())
  const toggle = (id) => setDone((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const pct = Math.round((done.size / judging.launchNeeds.length) * 100)
  return (
    <div className="launch">
      <div className="launch__meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
      <ul className="launch__list">
        {judging.launchNeeds.map((n) => (
          <li key={n.id}>
            <label className={done.has(n.id) ? 'is-done' : ''}>
              <input type="checkbox" checked={done.has(n.id)} onChange={() => toggle(n.id)} />
              <span className="launch__box" aria-hidden="true"><Icon name="check" size={14} strokeWidth={3} /></span>
              <span><strong>{n.label}</strong><small>{n.hint}</small></span>
            </label>
          </li>
        ))}
      </ul>
      <p className="launch__note">{done.size ? `${done.size} of ${judging.launchNeeds.length} thought through` : 'Tick what your project would need. Judges want to see you have thought about each.'}</p>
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
            <button key={x.name} type="button" role="tab" aria-selected={i === on} className={`dial__label${i === on ? ' is-on' : ''}`} style={{ left: `${50 + 37.5 * Math.cos(a)}%`, top: `${50 + 37.5 * Math.sin(a)}%` }} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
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
            <h3>Public code repo</h3>
            <p>Judges read the source, so the repository must be public.</p>
            <div className="dlv__url"><span className="dlv__lock"><Icon name="code" size={14} /></span>github.com/<b>your-team</b>/<b>your-project</b><em>Public</em></div>
          </article>

          <article className="dlv__card dlv--demo reveal">
            <span className="dlv__n">02</span>
            <h3>Working demo link</h3>
            <p>Host it anywhere. For phone apps, link a video of someone using it.</p>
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
                <h3>2-minute pitch video</h3>
                <p>The problem, who it helps and how it works. Upload to YouTube and set it to public or unlisted.</p>
              </div>
            </div>
            <PitchPlayer />
          </article>

          <article className="dlv__card dlv--launch reveal">
            <span className="dlv__n">04</span>
            <h3>Path to launch</h3>
            <p>What would it take to put this into real use?</p>
            <LaunchChecklist />
          </article>
        </div>
        <p className="judging__meta"><Icon name="spark" size={15} /> The submission form also asks which AI tools you used and what for.</p>

        <h3 className="subsection-title judging__rubric-title reveal">
          What judges <em className="accent">look for</em>
        </h3>
        {judging.status === 'draft' && <p className="judging__draft">{judging.note}</p>}
        <CriteriaDial />
      </div>
    </section>
  )
}
