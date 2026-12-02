import { tracks } from '../../content/awards.js'
import Icon from '../ui/Icon.jsx'

// Challenges: each one written with a nonprofit partner. Slots show as placeholders until a partnership is confirmed.
export default function Challenges() {
  return (
    <section id="challenges" className="section challenges">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">challenges</em>
        </h2>
        <p className="lede challenges__lede reveal">
          Every challenge is written with a nonprofit partner, around a real problem they face. Each one names its own finalists and a winner.
        </p>
          <ul className="tracks">
            {tracks.map((t, i) => (
              <li key={i} className={`track reveal${t.partner ? '' : ' is-pending'}`} style={{ '--c': t.color, '--d': `${i * 70}ms` }}>
                <span className="track__bigicon" aria-hidden="true"><Icon name={t.icon} size={150} strokeWidth={1} /></span>
                <div className="track__top">
                  {t.partner && t.logo
                    ? <img className="track__logo" src={t.logo} alt={`${t.partner} logo`} width="64" height="64" loading="lazy" />
                    : <span className="track__badge"><Icon name={t.icon} size={22} strokeWidth={1.75} /></span>}
                  <span className="track__n">{String(i + 1).padStart(2, '0')}</span>
                </div>
                {t.partner ? (
                  <>
                    <h4 className="track__name">{t.name}</h4>
                    <p className="track__text">{t.text}</p>
                    {t.note && <p className="track__pending">{t.note}</p>}
                    <p className="track__by">
                      With {t.url ? <a href={t.url} target="_blank" rel="noopener noreferrer"><strong>{t.partner}</strong></a> : <strong>{t.partner}</strong>}
                      {t.sponsor && <> · Sponsored by <strong>{t.sponsor}</strong></>}
                    </p>
                  </>
                ) : (
                  <>
                    <h4 className="track__name">Challenge {i + 1}</h4>
                    <p className="track__pending">Awaiting nonprofit partner</p>
                    <p className="track__text">Announced once the partnership is confirmed.</p>
                  </>
                )}
              </li>
            ))}
          </ul>
          <p className="track__cta reveal">
            Are you a nonprofit with a problem students could build for? <a href="#join">Partner with us</a>
          </p>

      </div>
    </section>
  )
}
