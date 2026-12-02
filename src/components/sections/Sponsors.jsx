import { sponsors } from '../../content/media.js'
import SponsorLoop from '../fx/SponsorLoop.jsx'

// Sponsors & partners ribbon, directly under the hero.
export default function Sponsors() {
  return (
    <section id="sponsors" className="sponsors" aria-label="Sponsors and partners">
      <SponsorLoop sponsors={sponsors} />
    </section>
  )
}
