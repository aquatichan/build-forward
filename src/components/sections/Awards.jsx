import { lazy, useRef } from 'react'
import { grandNote, special } from '../../content/awards.js'
import WhenNear from '../ui/WhenNear.jsx'
import Icon from '../ui/Icon.jsx'

const PrizeParticles = lazy(() => import('../fx/PrizeParticles.jsx'))

// Grand Awards podium, on screen: 2nd, 1st, 3rd. Prizes are TBD.
const PODIUM = [
  { form: 'silver', place: '2nd place' },
  { form: 'trophy', place: '1st place', top: true },
  { form: 'bronze', place: '3rd place' },
]

// Awards: Grand Awards (top three of the challenge winners) and sponsor special awards.
export default function Awards() {
  const stageRef = useRef(null)
  return (
    <section id="awards" className="section awards">
      <div className="section__inner">
          <h2 className="section-title reveal">
            Grand <em className="accent">Awards</em>
          </h2>
          <p className="awards__lede reveal">{grandNote}</p>
          <div ref={stageRef} className="prizes__stage">
            <WhenNear className="prizes__gl" keep={false} margin="40% 0px">
              <PrizeParticles stageRef={stageRef} />
            </WhenNear>
            {PODIUM.map((p) => (
              <div key={p.place} className={`prizes__slot${p.top ? ' is-top' : ''}`}>
                <div className="prizes__form" data-prize={p.form} />
                <div className="prizes__plinth">
                  <span className="display">{p.place}</span>
                  <span className="label">Prize TBD</span>
                </div>
              </div>
            ))}
          </div>

          <h3 className="subsection-title awards__sub reveal">
            Special <em className="accent">awards</em>
          </h3>
          <p className="awards__lede reveal">{special.note}</p>
          <ul className="specials">
            {special.awards.map((a, i) => (
              <li key={i} className="special is-open reveal" style={{ '--c': a.color, '--d': `${i * 80}ms` }}>
                <div className="special__head">
                  <img className="special__logo" src={a.logo} alt="" width="56" height="56" loading="lazy" />
                  <div>
                    <span className="special__n">Special award · {a.sponsor}</span>
                    <h4 className="special__name">{a.name}</h4>
                  </div>
                </div>
                <p className="special__text">{a.text}</p>
                <p className="special__prize">
                  <Icon name="gift" size={18} /> {a.prize}
                </p>
                <a className="special__link" href={a.link.url} target="_blank" rel="noopener noreferrer">
                  {a.link.label} <Icon name="arrowUpRight" size={13} />
                </a>
              </li>
            ))}
          </ul>
      </div>
    </section>
  )
}
