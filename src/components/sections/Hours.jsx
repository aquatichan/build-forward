import Icon from '../ui/Icon.jsx'
import { PixelText } from '../ui/Pixel.jsx'

const ROWS = [
  ['Student', 'Your name'],
  ['Working for', 'Your nonprofit partner'],
  ['Counts', 'Research, building, testing'],
]

// Verified volunteer hours: the pitch, next to a sample record with the stamp on it.
export default function Hours() {
  return (
    <section id="hours" className="section hours" aria-labelledby="hours-title">
      <div className="section__inner hours__inner px">
        <div className="hours__copy">
          <h2 id="hours-title" className="hours__title">Earn verified volunteer hours while you build</h2>
          <p>You are solving a real problem for a nonprofit, so the time you put in counts. Use it for graduation requirements, honor societies and applications.</p>
          <p className="hours__fine">Schools set their own rules on what they accept, so check with yours. <a href="#faq">More in the FAQ</a></p>
        </div>
        <div className="hours__card" role="img" aria-label="Sample volunteer record, stamped verified">
          <p className="hours__head"><Icon name="ticket" size={18} /> Volunteer record <span>Sample</span></p>
          <dl>{ROWS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <span className="hours__stamp"><PixelText text="Verified" gap={0.08} /></span>
        </div>
      </div>
    </section>
  )
}
