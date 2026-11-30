import { useMemo, useState } from 'react'
import { perks } from '../../content/resources.js'
import { library, libraryCategories } from '../../content/library.js'
import Icon from '../ui/Icon.jsx'

const ACCESS = { free: 'Free', plan: 'Free plan', verify: 'Student verification' }
const PAGE = 12

// Student resources: sponsor perks up top, then a searchable library of free public tools.
export default function Resources() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [beginner, setBeginner] = useState(false)
  const [all, setAll] = useState(false)

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase()
    return library.filter(
      (r) =>
        (cat === 'all' || r.cat === cat) &&
        (!beginner || r.beginner) &&
        (!t || `${r.name} ${r.for} ${r.note}`.toLowerCase().includes(t)),
    )
  }, [q, cat, beginner])
  const visible = all ? shown : shown.slice(0, PAGE)
  const catLabel = Object.fromEntries(libraryCategories.map((c) => [c.id, c.label]))

  return (
    <section id="resources" className="section resources">
      <div className="section__inner">
        <h2 className="section-title reveal">
          Student <em className="accent">resources</em>
        </h2>

        {/* sponsor perks: what every builder gets */}
        <p className="lib__eyebrow reveal">Sponsor perks for every builder</p>
        <ul className="perks">
          {perks.map((p) => (
            <li key={p.sponsor} className="perk reveal" style={{ '--c': p.color }}>
              <img src={p.logo} alt="" width="44" height="44" loading="lazy" />
              <div>
                <strong>{p.what}</strong>
                <span>{p.how}</span>
              </div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.sponsor} website`}>
                <Icon name="arrowUpRight" size={18} />
              </a>
            </li>
          ))}
        </ul>

        {/* public library */}
        <div className="lib__head reveal">
          <p className="lib__eyebrow">Free tools &amp; learning, {library.length} picks</p>
          <p className="lib__disclaimer">Public resources, not Build Forward sponsors. Some have paid plans, and account, age or school-verification rules vary.</p>
        </div>

        <div className="lib__controls">
          <label className="lib__search">
            <Icon name="search" size={16} />
            <span className="sr-only">Search resources</span>
            <input type="search" placeholder="Search: Python, flood data, prototypes…" value={q} onChange={(e) => { setQ(e.target.value); setAll(false) }} />
          </label>
          <button type="button" className={`lib__chip lib__chip--beginner${beginner ? ' is-on' : ''}`} aria-pressed={beginner} onClick={() => { setBeginner((b) => !b); setAll(false) }}>
            <Icon name="spark" size={14} /> Beginner-friendly
          </button>
        </div>
        <div className="lib__cats" role="group" aria-label="Filter by category">
          {[{ id: 'all', label: 'All' }, ...libraryCategories].map((c) => (
            <button key={c.id} type="button" className={`lib__chip${cat === c.id ? ' is-on' : ''}`} aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setAll(false) }}>
              {c.label}
            </button>
          ))}
        </div>

        <p className="lib__count" aria-live="polite">{shown.length} {shown.length === 1 ? 'resource' : 'resources'}</p>
        <ul className="lib__grid">
          {visible.map((r) => (
            <li key={r.url} className={`lib-card is-${r.access}`}>
              <div className="lib-card__top">
                <span className="lib-card__cat">{catLabel[r.cat]}</span>
                {r.beginner && <span className="lib-card__beg">Beginner</span>}
              </div>
              <h3 className="lib-card__name">
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  {r.name} <Icon name="arrowUpRight" size={14} />
                </a>
              </h3>
              <p className="lib-card__for">{r.for}</p>
              <p className="lib-card__access">
                <span className="lib-card__badge">{ACCESS[r.access]}</span>
                <span className="lib-card__note">{r.note}</span>
              </p>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="lib__empty">Nothing matches. Try another word or category.</p>}
        {shown.length > PAGE && (
          <button type="button" className="lib__more" onClick={() => setAll((v) => !v)}>
            {all ? 'Show fewer' : `Show all ${shown.length}`}
          </button>
        )}

        <aside className="lib__note">
          <Icon name="heart" size={18} />
          <p>
            <strong>Building with real people?</strong> Ask permission before collecting personal information, use public or simulated data when you can,
            and check with your community partner before testing with real users.
          </p>
        </aside>
      </div>
    </section>
  )
}
