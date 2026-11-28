import { lazy } from 'react'
import PixelSky from '../fx/PixelSky.jsx'
import Aurora from '../bits/Aurora.jsx'
import TextLoop from '../fx/TextLoop.jsx'
import WhenNear from '../ui/WhenNear.jsx'
import Icon from '../ui/Icon.jsx'

const PixelCity = lazy(() => import('../fx/PixelCity.jsx'))

// 01 Opening: a pixel-art night over Houston. The sky (stars, clouds, the HISD seal as the moon) fills the
// screen; downtown, rebuilt from a real surface scan, rises from the bottom with its windows lighting up.
// Under the tagline: the HISD endorsement, and along the street, the district's latest news
// (scraped from houstonisd.org at build time, see scripts/fetch-hisd-news.mjs).
export default function Hero() {
  return (
    <>
    <section id="top" className="hero" aria-labelledby="hero-title">
      <PixelSky className="hero__sky" />
      <Aurora className="hero__aurora" />
      <WhenNear className="hero__city" keep={false} margin="20% 0px">
        <PixelCity />
      </WhenNear>

      <div className="section__inner hero__inner">
        <h1 id="hero-title" className="hero__title">
          Build <em className="hero__grad">Forward.</em>
        </h1>
        <p className="hero__tag">the international project incubator</p>
        <a className="hero__endorse" href="https://www.houstonisd.org/" target="_blank" rel="noopener noreferrer">
          <img src="/brand/hisd-seal-teal-192.png" alt="" width="28" height="28" />
          <span>
            Endorsed by <strong>Houston ISD</strong>
          </span>
          <span className="hero__endorse-url">
            houstonisd.org <Icon name="arrowUpRight" size={14} />
          </span>
        </a>
      </div>

    </section>
    <div className="loop-band" aria-hidden="true"><TextLoop className="hero__loop" text="build ✦ forward" curviness={20} /></div>
    </>
  )
}
