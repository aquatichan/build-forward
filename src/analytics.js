import { logEvent } from 'firebase/analytics'
import { event } from './content/event.js'
import { analytics } from './firebase.js'

// Google Analytics events for the Google Form (production builds only). Page views, and scrolling to 90% of the
// page, come from GA itself. The form is Google's iframe, so scrolling or submitting inside it can't be seen.

const track = (name, params) => logEvent(analytics, name, params)

const isFormLink = (href) => href === event.links.updates || href.startsWith('https://docs.google.com/forms/')

export function initAnalytics() {
  if (!import.meta.env.PROD) return

  // Clicks on any link to the form, with the part of the page it was in.
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a || !isFormLink(a.href)) return
    const area = a.closest('section[id], header, footer')
    track('form_link_clicked', { location: area?.id || area?.tagName.toLowerCase() || 'page', label: a.textContent.trim() })
  })

  const embed = () => document.querySelector(`iframe[src="${event.links.updatesEmbed}"]`)

  // The embedded form only appears after the ticket is torn, so wait for it. Then note when it was opened,
  // and when at least half of it scrolled into view (each once per visit).
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    track('form_embed_viewed')
    io.disconnect()
  }, { threshold: 0.5 })
  const watch = () => {
    const form = embed()
    if (!form) return false
    track('form_embed_opened')
    io.observe(form)
    return true
  }
  if (!watch()) {
    const mo = new MutationObserver(() => watch() && mo.disconnect())
    mo.observe(document.body, { childList: true, subtree: true })
  }

  // Someone clicked into the embedded form: the only sign of that is the window losing focus to the iframe.
  let engaged = false
  window.addEventListener('blur', () => {
    if (engaged || !document.activeElement || document.activeElement !== embed()) return
    engaged = true
    track('form_embed_clicked')
  })
}
