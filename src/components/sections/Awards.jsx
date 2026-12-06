import { special } from '../../content/awards.js'
import { perks } from '../../content/resources.js'
import Icon from '../ui/Icon.jsx'

// Prizes: Grand Awards, sponsor special awards, and the perks every participant gets.
export default function Awards() {
  return (
    <section id="awards" className="section awards">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">prizes</em>
        </h2>
        <p className="awards__lede reveal">
          Every participant gets a certificate. The top three projects from among the challenge winners receive Grand Awards, with prizes still to be announced.
        </p>

        <h3 className="subsection-title awards__sub reveal">
          Special <em className="accent">awards</em>
        </h3>
        <p className="awards__lede reveal">{special.note}</p>
        <ul className="specials">
          {special.awards.map((a, i) => (
            <li key={a.name} className="special is-open reveal" style={{ '--c': a.color, '--d': `${i * 80}ms` }}>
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

        <h3 id="perks" className="subsection-title awards__sub reveal">
          Perks for <em className="accent">every builder</em>
        </h3>
        <ul className="perks">
          {perks.map((p) => (
            <li key={p.sponsor} className="reveal">
              <a className="perk" style={{ '--c': p.color }} href={p.url} target="_blank" rel="noopener noreferrer">
                <img src={p.logo} alt="" width="44" height="44" loading="lazy" />
                <div>
                  <strong>{p.what}</strong>
                  <span>{p.how}</span>
                </div>
                <Icon name="arrowUpRight" size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
