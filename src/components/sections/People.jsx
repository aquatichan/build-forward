import { lazy } from 'react'
import { people } from '../../content/details.js'
import WhenNear from '../ui/WhenNear.jsx'
import Icon from '../ui/Icon.jsx'
import { askContact } from '../ui/askContact.js'

const HoloCard = lazy(() => import('../bits/HoloCard.jsx'))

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
        {judges.members.length ? (
          <ul className="people__cards people__cards--judges">
            {judges.members.map((m) => (
              <li key={m.name} className="person reveal">
                <WhenNear className="person__card" margin="40% 0px" fallback={<img className="person__still" src={m.photo} alt="" />}>
                  <HoloCard image={m.photo} alt={m.name} preset="cosmos" glare={0} width={220} radius={16} intensity={0.25} />
                </WhenNear>
                <div className="person__meta"><strong>{m.name}</strong><span>{m.role}</span></div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="judges-soon reveal">
            <ul aria-hidden="true">{[0, 1, 2, 3].map((i) => <li key={i}><span>?</span></li>)}</ul>
            <div>
              <strong>Judges announced soon</strong>
              <p>Industry builders, nonprofit leaders and educators will review every submission. Want to judge?</p>
              <a href="#contact" onClick={askContact('Judge a challenge')}>Get in touch <Icon name="arrowRight" size={14} /></a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
