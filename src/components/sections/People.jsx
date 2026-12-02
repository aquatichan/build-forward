import { people } from '../../content/details.js'

// The people behind it: names and roles only, for groups that have members.
export default function People() {
  return (
    <section id="people" className="section people">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The people <em className="accent">behind it</em>
        </h2>
        {people.filter((g) => g.members.length).map((g) => (
          <div key={g.group} className="people__group reveal">
            <h3>{g.group}</h3>
            <ul>
              {g.members.map((m) => (
                <li key={m.name}><strong>{m.name}</strong><span>{m.role}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
