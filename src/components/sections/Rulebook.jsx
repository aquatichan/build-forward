import { useRef, useState } from 'react'
import { pages, RULEBOOK_PDF } from '../../content/rulebook.js'
import Icon from '../ui/Icon.jsx'
import './rulebook.css'

const LAST = pages.length // 8 pages = front cover, three two-page spreads, back cover
const LEAVES = LAST / 2
const posOf = (page) => Math.floor(page / 2) // 0 = closed (front), 4 = closed (back)
const pageAt = (pos) => Math.min(LAST, Math.max(1, pos * 2))

function Page({ page, className }) {
  return (
    <div className={`book__face ${className}`}>
      <img src={page.src} alt={page.alt} width="1400" height="1812" loading="lazy" decoding="async" draggable="false" />
    </div>
  )
}

// Rulebook: the PDF as a hardback flip book. Wide screens turn two-page spreads; phones show one page at a time.
export default function Rulebook() {
  const [page, setPage] = useState(1)
  const touch = useRef(null)
  const pos = posOf(page)
  const visible = pos === 0 ? [pages[0]] : pos === LEAVES ? [pages[LAST - 1]] : [pages[pos * 2 - 1], pages[pos * 2]]

  const isPhone = () => window.matchMedia('(max-width: 759px)').matches
  const step = (d) => setPage((p) => (isPhone() ? Math.min(LAST, Math.max(1, p + d)) : pageAt(Math.min(LEAVES, Math.max(0, posOf(p) + d)))))

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
    else return
    e.preventDefault()
  }
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - (touch.current ?? 0)
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
  }

  return (
    <section id="rulebook" className="section rulebook">
      <div className="section__inner">
        <div className="rulebook__head reveal">
          <h2 className="section-title">
            The <em className="accent">rulebook</em>
          </h2>
          <p className="lede">Who can join, what to build, what to submit and how it&rsquo;s judged. Click a page to turn it.</p>
        </div>

        <nav className="rulebook__tabs" aria-label="Rulebook contents">
          {pages.map((p) => {
            const on = visible.includes(p)
            return (
              <button key={p.n} type="button" className={on ? 'is-on' : ''} aria-current={on ? 'page' : undefined} onClick={() => setPage(p.n)}>
                {p.tab}
              </button>
            )
          })}
        </nav>

        <div className="rulebook__stage" tabIndex={0} role="group" aria-label="Rulebook. Use the left and right arrow keys to turn pages." onKeyDown={onKeyDown} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className={`book${pos === 0 ? ' is-front' : pos === LEAVES ? ' is-back' : ' is-open'}`} style={{ '--read': pos / LEAVES }}>
            <div className="book__board" aria-hidden="true" />
            {Array.from({ length: LEAVES }, (_, i) => {
              const turned = i < pos
              return (
                <div key={i} className={`book__leaf${turned ? ' is-turned' : ''}`} style={{ zIndex: turned ? i + 1 : LEAVES * 2 - i }} onClick={() => step(turned ? -1 : 1)}>
                  <Page page={pages[i * 2]} className="book__face--front" />
                  <Page page={pages[i * 2 + 1]} className="book__face--back" />
                </div>
              )
            })}
            <div className="book__spine" aria-hidden="true" />
          </div>

          <div className="book-single" onClick={() => step(page === LAST ? 1 - LAST : 1)}>
            <img key={page} src={pages[page - 1].src} alt={pages[page - 1].alt} width="1400" height="1812" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="rulebook__bar">
          <button type="button" className="rulebook__turn" onClick={() => step(-1)} disabled={page === 1} aria-label="Previous page">
            <Icon name="arrowRight" size={18} />
          </button>
          <p className="rulebook__count" aria-live="polite">
            <span className="rulebook__count--spread">{visible.length > 1 ? `Pages ${visible[0].n}–${visible[1].n}` : visible[0].tab}</span>
            <span className="rulebook__count--single">Page {page}</span> of {LAST}
          </p>
          <button type="button" className="rulebook__turn" onClick={() => step(1)} disabled={pos === LEAVES && page === LAST} aria-label="Next page">
            <Icon name="arrowRight" size={18} />
          </button>
          <a className="rulebook__btn" href={RULEBOOK_PDF} target="_blank" rel="noopener noreferrer">
            Download PDF <Icon name="arrowUpRight" size={15} />
          </a>
        </div>

      </div>
    </section>
  )
}
