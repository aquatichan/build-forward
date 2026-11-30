import { sponsors } from '../../content/media.js'
import SponsorStickers from '../fx/SponsorStickers.jsx'

// Sponsors & partners: click a sticker to peel it and see who they are.
export default function Sponsors() {
  return (
    <section id="sponsors" className="section sponsors-section">
      <div className="section__inner">
        <h2 className="section-title reveal">
          Sponsors &amp; <em className="accent">partners</em>
        </h2>
        <SponsorStickers sponsors={sponsors} />
        <p className="sponsors__note">
          Click a sticker to peel it. Want your logo here? <a href="#join">Get in touch</a>
        </p>
      </div>
    </section>
  )
}
