import { lazy, useState } from 'react'
import { people } from '../../content/details.js'
import WhenNear from '../ui/WhenNear.jsx'

const CircularCarousel = lazy(() => import('../bits/CircularCarousel.jsx'))

// People spotlight. The group in focus is centered: a full-size carousel with its names underneath.
// The other group waits at the side as a small fanned stack of cards (Judges on the left while Founding team
// is in focus; Founding team on the right while Judges are). Click the stack, or a tab, to swap.
const cardsFor = (g) =>
  g.members.length
    ? g.members.map((m, i) => ({ src: m.photo || `/placeholders/people-${g.slug}-${(i % 5) + 1}.jpg`, alt: m.name, title: m.name, subtitle: m.role }))
    : Array.from({ length: 5 }, (_, i) => ({ src: `/placeholders/people-${g.slug}-${i + 1}.jpg`, alt: `${g.group} placeholder ${i + 1}` }))

// a cylinder needs a few cards to read as a ring, so small groups repeat around it
const ringFor = (g) => {
  const c = cardsFor(g)
  return c.length >= 5 ? c : Array.from({ length: Math.ceil(6 / c.length) * c.length }, (_, i) => c[i % c.length])
}

function Stack({ g, onOpen, side }) {
  const c = cardsFor(g).slice(0, 3)
  return (
    <button type="button" className={`spot__stack is-${side}`} onClick={onOpen} aria-label={`Show ${g.group}`}>
      <span className="spot__fan" aria-hidden="true">
        {c.map((x, i) => <img key={i} src={x.src} alt="" style={{ '--i': i - 1 }} />)}
      </span>
      <strong>{g.group}</strong>
      <span className="spot__view">{g.members.length ? `${g.members.length} people` : 'Coming soon'} · View {side === 'left' ? '←' : '→'}</span>
    </button>
  )
}

export default function PeopleSpotlight() {
  const [focus, setFocus] = useState(0)
  const g = people[focus]
  const otherIdx = focus === 0 ? 1 : 0
  const other = people[otherIdx]
  const side = focus === 0 ? 'left' : 'right'

  return (
    <div className="spot">
      <div className="spot__tabs" role="tablist" aria-label="People">
        {people.map((p, k) => (
          <button key={p.group} type="button" role="tab" aria-selected={k === focus} className={k === focus ? 'is-on' : ''} onClick={() => setFocus(k)}>
            {p.group}
            <span>{p.members.length || 'Soon'}</span>
          </button>
        ))}
      </div>

      <div className="spot__stage">
        <div className="spot__side">{side === 'left' && <Stack g={other} side="left" onOpen={() => setFocus(otherIdx)} />}</div>

        <section key={g.group} className="spot__main" aria-label={g.group}>
          <WhenNear className="spot__carousel" keep={false} margin="30% 0px" fallback={<img className="people__still" src={cardsFor(g)[0].src} alt="" />}>
            <CircularCarousel
              items={ringFor(g)}
              preset="cylinder"
              cardWidth={220}
              aspectRatio={0.8}
              gap={18}
              cornerRadius={16}
              autoplay="drift"
              speed={14}
              depthFade={0.55}
              fadeColor="#f5f8ff"
              captions={false}
              pauseOnHover
              focusOnClick={false}
            />
          </WhenNear>
          {g.members.length ? (
            <ul className="spot__names">
              {g.members.map((m) => (
                <li key={m.name}><strong>{m.name}</strong><span>{m.role}</span></li>
              ))}
            </ul>
          ) : (
            <p className="spot__soon">Names and photos coming soon</p>
          )}
        </section>

        <div className="spot__side">{side === 'right' && <Stack g={other} side="right" onOpen={() => setFocus(otherIdx)} />}</div>
      </div>
    </div>
  )
}
