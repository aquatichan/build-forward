import { useState } from 'react'
import { ideas } from '../../content/ideas.js'
import { code } from '../../content/code.js'
import CodeMorph from '../fx/CodeMorph.jsx'
import Icon from '../ui/Icon.jsx'

// Need an idea? Example projects for beginners or teams without one yet. Not real submissions.
// Left: the list of ideas. Right: the selected idea's blueprint mockup (or its starter code), with the details below.
export default function Projects() {
  const [i, setI] = useState(0)
  const [view, setView] = useState('mockup')
  const idea = ideas[i]

  return (
    <section id="projects" className="section projects">
      <div className="section__inner">
        <div className="ideas__head reveal">
          <h2 className="section-title">
            Need an <em className="accent">idea?</em>
          </h2>
          <p className="lede">
            Example projects to get you started. They are not submissions, just a feel for the size of thing a team can build in about two months.
          </p>
        </div>

        <div className="ideas reveal">
          <ol className="ideas__list" role="tablist" aria-label="Example ideas">
            {ideas.map((d, k) => (
              <li key={d.title}>
                <button type="button" role="tab" aria-selected={k === i} className={k === i ? 'is-on' : ''} onClick={() => { setI(k); setView('mockup') }}>
                  <span className="ideas__n">{String(k + 1).padStart(2, '0')}</span>
                  <span className="ideas__t">
                    <strong>{d.title}</strong>
                    <small>{d.level}</small>
                  </span>
                  <Icon name="arrowRight" size={16} />
                </button>
              </li>
            ))}
          </ol>

          <article key={idea.title} className="ideas__show" role="tabpanel">
            <div className="ideas__stage">
              <div className="ideas__switch" role="tablist" aria-label="View">
                <button type="button" role="tab" aria-selected={view === 'mockup'} className={view === 'mockup' ? 'is-on' : ''} onClick={() => setView('mockup')}>Blueprint</button>
                <button type="button" role="tab" aria-selected={view === 'code'} className={view === 'code' ? 'is-on' : ''} onClick={() => setView('code')}>Starter code</button>
              </div>
              {view === 'mockup' ? (
                <img src={idea.mockup} alt={`Blueprint mockup of ${idea.title}`} loading="lazy" />
              ) : (
                <div className="ideas__code"><CodeMorph snippets={code[idea.title]} /></div>
              )}
            </div>
            <div className="ideas__body">
              <div className="ideas__meta">
                <span className={`ideas__level is-${idea.level.toLowerCase()}`}>{idea.level}</span>
                <span className="ideas__tag">Example idea</span>
              </div>
              <h3 className="ideas__name">{idea.title}</h3>
              <p className="ideas__text">{idea.summary}</p>
              <div className="ideas__row">
                <ul className="ideas__impact">
                  {idea.impact.map((m) => (
                    <li key={m.label}><Icon name={m.icon} size={16} /> {m.label}</li>
                  ))}
                </ul>
                <p className="ideas__with"><span>Built with</span> {idea.builtWith}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
