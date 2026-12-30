import { faq } from '../../content/faq.js'
import Icon from '../ui/Icon.jsx'

// FAQ: native <details> accordion, so it works without JS and is keyboard accessible.
export default function FAQ() {
  return (
    <section id="faq" className="section faq">
      <div className="section__inner faq__inner">
        <h2 className="section-title reveal">
          Frequently asked <em className="accent">questions</em>
        </h2>
        <div className="faq__list">
          {faq.map((f, i) => (
            <details key={f.q} className="faq__item px reveal" style={{ '--d': `${i * 50}ms` }}>
              <summary>
                <span>{f.q}</span>
                <span className="faq__plus" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
