import { useState } from 'react'
import { event } from '../../content/event.js'
import { judging } from '../../content/judging.js'
import { CT, date, when } from '../../content/time.js'
import CriteriaDial from './CriteriaDial.jsx'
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
          <article className="dlv__card px dlv--repo reveal">
            <BrandIcon name="github" size={40} color="currentColor" className="dlv__logo" />
            <h3>Code repository</h3>
            <p>A link to your code. Public, or shared with the judges.</p>
            <div className="dlv__url"><span className="dlv__lock"><Icon name="code" size={14} /></span>github.com/<b>your-team</b>/<b>your-project</b><em>Judges can open</em></div>
          </article>

          <article className="dlv__card px dlv--demo reveal">
            <h3>Working demo</h3>
            <p>A live site, app, notebook or other prototype link the judges can open.</p>
            <ul className="dlv__hosts">
              {HOSTS.map((h) => (
                <li key={h.id}><a href={h.url} target="_blank" rel="noopener noreferrer"><BrandIcon name={h.id} size={22} />{h.name}</a></li>
              ))}
            </ul>
          </article>

          <article className="dlv__card px dlv--video reveal">
            <div className="dlv__video-head">
              <BrandIcon name="youtube" size={34} />
              <div>
                <h3>2–3 minute demo video</h3>
                <p>Show the problem, your solution and who it helps. It should play without a download.</p>
              </div>
            </div>
            <PitchPlayer />
          </article>

          <article className="dlv__card px dlv--launch reveal">
            <h3>Written summary</h3>
            <p>One page on the nonprofit’s problem and the impact you expect. Also include your roster, chosen challenge, AI tool disclosure and credits for outside assets (<a href="#rulebook">rulebook §5</a>).</p>
            <SubmitChecklist />
          </article>
        </div>
        <h3 className="subsection-title judging__rubric-title reveal">
          What judges <em className="accent">look for</em>
        </h3>
        <p className="lede">At least two judges score every entry on four criteria, each worth a quarter. Turn the dial to see what a strong project does.</p>
        <CriteriaDial />
      </div>
    </section>
  )
}
