import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Fonts (Parkinsans, Instrument Serif, Space Mono) load from Google Fonts in index.html for now;
// switch to self-hosted @fontsource packages once they can be installed.
import './styles/tokens.css'
import './styles/base.css'
import './styles/typography.css'
import './styles/ui.css'
import './styles/blueprint.css'
import { initAnalytics } from './analytics.js'
import App from './App.jsx'

// The built page is prerendered to static HTML, so the browser hydrates it; in `vite dev` the root is empty and it renders fresh.
const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

initAnalytics()
