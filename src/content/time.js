// Time helpers for the schedule. `tz` is an IANA zone ('America/Chicago') or undefined for the viewer's local zone.
export const CT = 'America/Chicago'

export function dayKey(iso, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(iso)).map((x) => [x.type, x.value]))
  return `${p.year}-${p.month}-${p.day}`
}

export const time = (iso, tz) => new Date(iso).toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).replace(':00', '')

export const date = (iso, tz, o = { month: 'short', day: 'numeric' }) => new Date(iso).toLocaleDateString('en-US', { timeZone: tz, ...o })

// "10 AM – 12 PM", "11:59 PM", or for multi-day phases "Mar 28 – Apr 7"
export function when(m, tz) {
  if (m.type === 'phase') return `${date(m.at, tz)} – ${date(m.until, tz)}`
  return m.until ? `${time(m.at, tz)} – ${time(m.until, tz)}` : time(m.at, tz)
}

export function zoneName(tz, at = Date.now()) {
  return new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(new Date(at)).find((x) => x.type === 'timeZoneName')?.value || ''
}
