import { lazy } from 'react'
import { people } from '../../content/details.js'
import WhenNear from '../ui/WhenNear.jsx'
import { PixelText } from '../ui/Pixel.jsx'
import Icon from '../ui/Icon.jsx'
import { askContact } from '../ui/askContact.js'

const HoloCard = lazy(() => import('../bits/HoloCard.jsx'))

const JUDGE_HUES = ['#5b2bff', '#0b7fc4', '#2563ff', '#7a1cff', '#0a1330']

// The people behind it: the founding team as holo cards, with the judges underneath.
export default function People() {
  const [team, judges] = people
  return (
    <section id="people" className="section people">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The people <em className="accent">behind it</em>
        </h2>

        <h3 className="people__group reveal">{team.group}</h3>
        <ul className="people__cards">
          {team.members.map((m, i) => {
            const src = m.photo || m.placeholder
            return (
              <li key={m.name} className="person reveal" style={{ '--d': `${i * 90}ms` }}>
                <WhenNear className="person__card" margin="40% 0px" fallback={<img className="person__still" src={src} alt="" width="640" height="800" />}>
                  <HoloCard image={src} alt={`${m.name}${m.photo ? '' : ' (photo coming soon)'}`} preset="cosmos" glare={0} width={300} radius={18} intensity={m.photo ? 0.1 : 0.6} frame={3} shadow />
                </WhenNear>
                <div className="person__meta">
                  <strong>{m.name}</strong>
                  <span>{m.role}</span>
                </div>
              </li>
            )
          })}
        </ul>

        <h3 className="people__group people__group--judges reveal">{judges.group}</h3>
        <ul className="judges">
          {judges.members.map((m, i) => (
            <li key={m.name} className="judge px reveal" style={{ '--c': JUDGE_HUES[i % JUDGE_HUES.length], '--d': `${i * 60}ms` }}>
              <PixelText className="judge__initials" text={m.initials} />
              <div>
                <strong>{m.name}</strong>
                {m.role && <span>{m.role}{m.org && `, ${m.org}`}</span>}
                {m.url && <a href={m.url} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn <Icon name="arrowUpRight" size={13} /></a>}
              </div>
            </li>
          ))}
          <li className="judge judge--open px reveal">
            <PixelText className="judge__initials" text="You" />
            <div>
              <strong>Want to judge?</strong>
              <span>Industry builders, nonprofit leaders and educators are welcome.</span>
              <a href="#contact" onClick={askContact('Judge or mentor')}>Get in touch <Icon name="arrowRight" size={13} /></a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
