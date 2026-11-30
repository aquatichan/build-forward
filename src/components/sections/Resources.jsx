import { resources } from '../../content/resources.js'
import Icon from '../ui/Icon.jsx'

// Student resources: free tools and credits for builders.
export default function Resources() {
  return (
    <section id="resources" className="section resources">
      <div className="section__inner">
        <h2 className="section-title reveal">
          Student <em className="accent">resources</em>
        </h2>
        <p className="lede resources__lede reveal">Free tools and credits to build with. Claim them before the opening ceremony.</p>
        <ul className="res-grid">
          {resources.map((r, i) => (
            <li key={r.name} className="res reveal" style={{ '--c': r.color, '--d': `${i * 70}ms` }}>
              <span className="res__by">{r.by}</span>
              <h3 className="res__name">{r.name}</h3>
              <p className="res__text">{r.text}</p>
              <a className="res__cta" href={r.url} target="_blank" rel="noopener noreferrer">
                {r.cta} <Icon name="arrowUpRight" size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
