import { lazy } from 'react'
import PixelSky from '../fx/PixelSky.jsx'
import Aurora from '../bits/Aurora.jsx'
import TextLoop from '../fx/TextLoop.jsx'
import WhenNear from '../ui/WhenNear.jsx'
import Countdown from '../fx/Countdown.jsx'
import Icon from '../ui/Icon.jsx'
import { primaryCta } from '../../content/event.js'

const PixelCity = lazy(() => import('../fx/PixelCity.jsx'))

// 01 Opening: a pixel-art night sky with the city rising from the bottom; the title on the left,
// a live countdown to the next milestone on the right.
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
        <div className="hero__intro">
          <p className="hero__sub">
            A free, online social impact hackathon where student teams build tech for real nonprofits. Jan 24 to Mar 27, 2027.
          </p>
          <p className="hero__where">
            Open to middle school, high school and college students anywhere, including Houston and across Texas, with challenges from Houston nonprofits like Compudopt and Second Servings.
          </p>
        </div>
        <div className="hero__ctas">
          <a className="hero__cta" href={primaryCta().href} target="_blank" rel="noopener noreferrer">
            {primaryCta().label} <Icon name="arrowUpRight" size={18} />
          </a>
          <a className="hero__cta2" href="#how">How it works <Icon name="arrowRight" size={16} /></a>
        </div>
        <Countdown className="hero__cd" />
      </div>

    </section>
    <div className="loop-band" aria-hidden="true"><TextLoop className="hero__loop" text="build ✦ forward" curviness={20} /></div>
    </>
  )
}
