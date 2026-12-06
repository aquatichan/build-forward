import BigCalendar from '../fx/BigCalendar.jsx'

// Schedule: the whole season on one calendar. Hover (or focus) a day for every detail; keynotes show on their date.
export default function Schedule() {
  return (
    <section id="schedule" className="section schedule">
      <div className="section__inner">
        <h2 className="section-title reveal">
          The <em className="accent">schedule</em>
        </h2>
        <p className="lede schedule__lede reveal">
          Hover a day for the full details. Times are in Central Time, with a switch for your own.
        </p>
        <BigCalendar />
      </div>
    </section>
  )
}
