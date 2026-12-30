import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { faq } from './content/faq.js'
import { event } from './content/event.js'
import { sponsors } from './content/media.js'
import { tracks } from './content/awards.js'
import { SITE_URL } from '../site.config.js'

// Used at build time by scripts/prerender.mjs to turn the page into static HTML.
export function render() {
  return renderToString(<App />)
}

// FAQPage structured data, built from the same array the FAQ section renders so the answers match word for word.
export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export { faq, tracks }

// Organization, website and event structured data, built from the same content files as the page.
const SPONSORS = ['Notion', 'Linear', 'Graphify Labs', 'Momen', 'Scrimba', 'Boot.dev']
export function eventJsonLd() {
  const at = (id) => event.timeline.find((t) => t.id === id).at
  const org = `${SITE_URL}/#organization`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': org, name: 'Build Forward', url: `${SITE_URL}/`, logo: `${SITE_URL}/brand/bf-mark-t.png`,
        description: 'A student-run organization in Houston, Texas that runs free online hackathons where students build tools for nonprofits. Fiscally sponsored by Hack Club, a 501(c)(3) nonprofit.',
        sameAs: event.socials.filter((s) => s.id !== 'discord').map((s) => s.url),
      },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Build Forward', url: `${SITE_URL}/`, inLanguage: 'en', publisher: { '@id': org } },
      {
        '@type': 'Event', '@id': `${SITE_URL}/#event`, name: 'Build Forward Houston Challenge 2027', url: `${SITE_URL}/`, image: `${SITE_URL}/og.png?v=2`, inLanguage: 'en',
        description: 'A free, online, student-run hackathon where teams of 1 to 6 middle school, high school and college students from anywhere in the world build real tools for Houston nonprofits.',
        startDate: at('buildopen'), endDate: at('submit'),
        eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        location: { '@type': 'VirtualLocation', url: `${SITE_URL}/` },
        isAccessibleForFree: true,
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', validFrom: at('register'), url: `${SITE_URL}/` },
        organizer: { '@id': org },
        sponsor: sponsors.filter((s) => SPONSORS.includes(s.name)).map((s) => ({ '@type': 'Organization', name: s.name, url: s.url })),
      },
    ],
  }
}
