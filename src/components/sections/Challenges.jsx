import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { tracks } from '../../content/awards.js'
import Icon from '../ui/Icon.jsx'
import YCBadge from '../ui/YC.jsx'
import { ChallengeArt } from '../ui/Pixel.jsx'

// Challenges: each one written with a nonprofit partner. Slots show as placeholders until a partnership is confirmed.
export default function Challenges() {
  const [open, setOpen] = useState(null)
  const openPrompt = (t) => setOpen(t)
  const closePrompt = () => setOpen(null)
  // Overlay (not a native modal) so the custom cursor stays visible above it; lock page scroll and close on Esc.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.documentElement.classList.add('is-locked')
    return () => { document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('is-locked') }
  }, [open])
  return (
    <section id="challenges" className="section challenges">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">challenges</em>
        </h2>
        <p className="lede challenges__lede reveal">
          Every challenge is written with a partner, mostly nonprofits, around a real problem they face. Each one names its own finalists and a winner.
        </p>
          <ul className="tracks">
            {tracks.map((t, i) => (
              <li key={i} className={`track px reveal${t.partner ? '' : ' is-pending'}${t.feature ? ' track--feature' : ''}`} style={{ '--c': t.color, '--d': `${i * 70}ms` }}>
                {t.feature && <div className="track__hook"><ChallengeArt name={t.art} color="#ff6b2c" /></div>}
                <div className="track__top">
                  {t.partner && t.logo
                    ? <img className="track__logo" src={t.logo} alt={`${t.partner} logo`} width="64" height="64" loading="lazy" />
                    : <span className="track__badge"><Icon name={t.icon} size={22} strokeWidth={1.75} /></span>}
                  {!t.feature && <ChallengeArt name={t.art} color={t.color} className="track__art" />}
                </div>
                {t.partner ? (
                  <>
                    <h3 className="track__name">{t.name}</h3>
                    <p className="track__text">{t.text}</p>
                    {t.note && <p className="track__pending">{t.note}</p>}
                    {t.prompt && (
                      <button type="button" className="track__read" onClick={() => openPrompt(t)}>
                        Read the full prompt <Icon name="arrowUpRight" size={14} />
                      </button>
                    )}
                    <p className="track__by">
                      With {t.url ? <a href={t.url} target="_blank" rel="noopener noreferrer"><strong>{t.partner}</strong></a> : <strong>{t.partner}</strong>}
                      {t.sponsor && <> · Sponsored by <strong>{t.sponsor}</strong></>}
                      {t.yc && <YCBadge />}
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="track__name">Challenge {i + 1}</h3>
                    <p className="track__pending">Awaiting nonprofit partner</p>
                    <p className="track__text">Announced once the partnership is confirmed.</p>
                  </>
                )}
              </li>
            ))}
          </ul>
          {open && createPortal(
          <div className="prompt" role="dialog" aria-modal="true" aria-label={open.name} style={{ '--c': open.color }} onClick={(e) => e.target === e.currentTarget && closePrompt()}>
            <div className="prompt__card">
              <div className="prompt__body">
                <button type="button" className="prompt__x" onClick={closePrompt} aria-label="Close">×</button>
                <header className="prompt__head">
                  {open.logo && <img src={open.logo} alt="" width="56" height="56" />}
                  <div>
                    <p className="prompt__kicker">Challenge prompt · with {open.partner}</p>
                    <h3>{open.name}</h3>
                  </div>
                </header>
                <h4>The problem</h4>
                <p>{open.prompt.problem}</p>
                <h4>The challenge</h4>
                <p>{open.prompt.ask}</p>
                {open.prompt.needs && (<><h4>What it needs to do</h4><ul>{open.prompt.needs.map((n) => <li key={n}>{n}</li>)}</ul></>)}
                <h4>Things to think about</h4>
                <ul>{open.prompt.think.map((n) => <li key={n}>{n}</li>)}</ul>
                {open.prompt.after && (<><h4>If you win</h4><p>{open.prompt.after}</p></>)}
                <p className="prompt__foot">The full brief is posted when the build period opens on Jan 25, 2027. Submission and judging rules are in the <a href="#rulebook">rulebook</a>.</p>
              </div>
            </div>
          </div>,
          document.body)}
          <p className="track__cta reveal">
            Are you a nonprofit with a problem students could build for? <a href="#join">Partner with us</a>
          </p>

      </div>
    </section>
  )
}
