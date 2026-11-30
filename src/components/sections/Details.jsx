import { lazy, useRef } from 'react'
import { facts, rules } from '../../content/details.js'
import { tiers, tracks, grandNote, special } from '../../content/awards.js'
import WhenNear from '../ui/WhenNear.jsx'
import SponsorStickers from '../fx/SponsorStickers.jsx'
import PeopleCarousels from '../fx/PeopleCarousels.jsx'
import Icon from '../ui/Icon.jsx'

const PrizeParticles = lazy(() => import('../fx/PrizeParticles.jsx'))

// Grand Awards podium, on screen: 2nd, 1st, 3rd. Prizes are TBD.
const PODIUM = [
  { form: 'silver', place: '2nd place', icon: 'exhibit' },
  { form: 'trophy', place: '1st place', icon: 'exhibit', top: true },
  { form: 'bronze', place: '3rd place', icon: 'exhibit' },
]

// 06 Details and people: key info, the awards and the people.
export default function Details() {
  const stageRef = useRef(null)
  return (
    <section id="details" className="section details">
      <div className="section__inner">
        <h2 className="section-title details__title reveal">
          The <em className="accent">details</em>
        </h2>
        <div className="cards">
          {facts.map((f, i) => (
            <article key={f.title} className="outline-card reveal">
              <div className="outline-card__top">
                <Icon name={f.icon} size={28} strokeWidth={1.5} />
                <span className="outline-card__n">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="display">{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
        <p className="details__rules label reveal">
          <span className="tag tag--fill">Rules · {rules.status}</span>
          {rules.note}
        </p>

        {/* awards: tiers, tracks (with their sponsors), grand awards podium, special awards */}
        <div className="prizes">
          <div className="prizes__head reveal">
            <h2 className="section-title details__title">
              The <em className="accent">awards</em>
            </h2>
            <p className="prizes__note">Prizes TBD as sponsors join.</p>
          </div>

          <div className="cards awards__tiers">
            {tiers.map((t) => (
              <article key={t.name} className="outline-card reveal">
                <div className="outline-card__top">
                  <Icon name={t.icon} size={26} strokeWidth={1.5} />
                </div>
                <h3 className="display">{t.name}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>

          <h3 className="subsection-title awards__sub reveal">
            Four <em className="accent">tracks</em>
          </h3>
          <p className="awards__lede reveal">Each track names its own finalists and a winner.</p>
          <ul className="tracks">
            {tracks.map((t, i) => (
              <li key={t.name} className="track reveal" style={{ '--c': t.color, '--d': `${i * 70}ms` }}>
                <span className="track__bigicon" aria-hidden="true"><Icon name={t.icon} size={150} strokeWidth={1} /></span>
                <div className="track__top">
                  <span className="track__badge"><Icon name={t.icon} size={22} strokeWidth={1.75} /></span>
                  <span className="track__n">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h4 className="track__name">
                  <span className="track__ai">AI +</span> {t.name.replace('AI + ', '')}
                </h4>
                <p className="track__text">{t.text}</p>
                <ul className="track__ideas" aria-label="Example ideas">
                  {t.ideas.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <p className="track__by">Track sponsors</p>
                <div className="track__sponsors">
                  <SponsorStickers sponsors={t.sponsors} />
                </div>
              </li>
            ))}
          </ul>

          <h3 className="subsection-title awards__sub reveal">
            Grand <em className="accent">Awards</em>
          </h3>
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
              <li key={i} className={`special reveal${a.name ? ' is-open' : ''}`} style={{ '--d': `${i * 80}ms` }}>
                <span className="special__seal" aria-hidden="true">{a.name ? '★' : '?'}</span>
                <span className="special__n">Special award {String(i + 1).padStart(2, '0')}</span>
                <h4 className="special__name">{a.name || 'Sealed'}</h4>
                {a.name ? (
                  <>
                    <p className="special__text">{a.text}</p>
                    {a.prize && (
                      <p className="special__prize">
                        <Icon name="gift" size={16} /> {a.prize}
                      </p>
                    )}
                    {a.links && (
                      <p className="special__links">
                        {a.links.map((l) => (
                          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                            {l.label} <Icon name="arrowUpRight" size={13} />
                          </a>
                        ))}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="special__hint">Rumored: {a.hint.toLowerCase()}</p>
                )}
                <span className="special__tag">{a.sponsor ? `By ${a.sponsor}` : 'Sponsor TBA'}</span>
              </li>
            ))}
          </ul>
        </div>

        <h2 className="section-title details__title details__title--people reveal">
          The people <em className="accent">behind it</em>
        </h2>
        <PeopleCarousels />

      </div>
    </section>
  )
}
