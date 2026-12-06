import { useSyncExternalStore } from 'react'

// The page is prerendered to static HTML at build time, so anything that depends on "now" or the visitor's
// time zone must render the same thing on the server and on the browser's first (hydration) render.
// These hooks use a fixed value for that first pass, then switch to the real one right after hydration.

const SERVER_NOW = Date.UTC(2026, 11, 6, 12) // any fixed instant; only used for the prerendered HTML
const stores = new Map()

function storeFor(ms) {
  let s = stores.get(ms)
  if (s) return s
  let value = Date.now()
  const subs = new Set()
  let id = 0
  s = {
    subscribe(cb) {
      value = Date.now()
      subs.add(cb)
      if (subs.size === 1) id = setInterval(() => { value = Date.now(); subs.forEach((f) => f()) }, ms)
      return () => {
        subs.delete(cb)
        if (!subs.size) clearInterval(id)
      }
    },
    get: () => value,
  }
  stores.set(ms, s)
  return s
}

// Current time in ms, refreshed every `ms` milliseconds.
export function useNow(ms = 1000) {
  const s = storeFor(ms)
  return useSyncExternalStore(s.subscribe, s.get, () => SERVER_NOW)
}

// The visitor's IANA time zone ('America/Chicago' on the server / first render).
const noop = () => () => {}
export function useLocalTz(fallback = 'America/Chicago') {
  return useSyncExternalStore(noop, () => Intl.DateTimeFormat().resolvedOptions().timeZone, () => fallback)
}
