import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { faq } from './content/faq.js'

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
