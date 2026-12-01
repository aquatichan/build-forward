import { photos, sponsors } from '../../content/media.js'
import GridMotion from '../bits/GridMotion.jsx'
import SponsorLoop from '../fx/SponsorLoop.jsx'

// 02 Stories: a full-bleed drifting wall of photos, with the sponsors & partners ribbon along the bottom edge.
// two passes in different orders so rows don't repeat the same run of photos
const wall = [...photos, ...[3, 6, 0, 8, 5, 1, 7, 2, 4].map((i) => photos[i % photos.length])].map((p) => ({ src: p.src, alt: '' }))

export default function Stories() {
  return (
    <section id="stories" className="section stories">
      <div className="stories__wall" aria-hidden="true">
        <GridMotion items={wall} rows={4} angle={-8} gap={12} radius={8} speed={14} dim={0} spotlight={0.8} fade={0} parallax={0.4} />
      </div>


      <div className="stories__sponsors">
        <SponsorLoop sponsors={sponsors} />
      </div>
    </section>
  )
}
