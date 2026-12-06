import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SITE_URL } from './site.config.js'

// Replaces __SITE_URL__ in index.html with the address from site.config.js.
const siteUrl = () => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', SITE_URL),
})

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), siteUrl()],
  // the server bundle (used only to prerender the page) doesn't need a copy of public/
  build: { copyPublicDir: !isSsrBuild },
}))
