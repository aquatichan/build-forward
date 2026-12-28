// Runs after `vite build` and `vite build --ssr`. Turns the React page into static HTML (so search engines and
// AI crawlers that don't run JavaScript can read it) and writes robots.txt, sitemap.xml and llms.txt into dist/.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { SITE_URL } from '../site.config.js'
import { event } from '../src/content/event.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = (f) => resolve(root, 'dist', f)

const { render, faqJsonLd } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

// 1. the page
let html = readFileSync(dist('index.html'), 'utf8')
const mount = '<div id="root"></div>'
if (!html.includes(mount) || !html.includes('<!--faq-jsonld-->')) throw new Error('prerender: index.html is missing the root div or the FAQ marker')
const faq = JSON.stringify(faqJsonLd()).replaceAll('<', '\\u003c')
html = html.replace(mount, () => `<div id="root">${render()}</div>`).replace('<!--faq-jsonld-->', () => `<script type="application/ld+json">${faq}</script>`)
writeFileSync(dist('index.html'), html)

// 2. crawler files
// lastmod = the day the site's source last changed: the last commit that touched it, or today (Houston time) if there
// are uncommitted changes or no git history. Rebuilding or redeploying the same source does not change it.
function lastModified() {
  const sources = ['index.html', 'site.config.js', 'src', 'public']
  const git = (...args) => execFileSync('git', [...args, '--', ...sources], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  try {
    return git('status', '--porcelain') ? today : git('log', '-1', '--format=%cs') || today
  } catch {
    return today
  }
}
writeFileSync(dist('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
writeFileSync(
  dist('sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${lastModified()}</lastmod>\n  </url>\n</urlset>\n`,
)
const join = event.links.register || event.links.updates
writeFileSync(
  dist('llms.txt'),
  `# Build Forward

> Build Forward is a free, online social impact hackathon where student teams build tech for real nonprofits.

- Who can join: any currently enrolled middle school, high school or college student, anywhere in the world, including Houston and across Texas. No coding experience needed.
- Dates: registration opens Jan 4, 2027; opening ceremony Jan 24; build period Jan 25 to Mar 27, 2027.
- Cost: free.
- Team size: 1 to 6 students.
- [Official rulebook (PDF)](${SITE_URL}/rulebook/Build-Forward-Rulebook.pdf)
- Challenge partners: Houston nonprofits [Compudopt](https://www.compudopt.org/) and [Second Servings of Houston](https://www.secondservingshouston.org), with [Houston Food Bank](https://www.houstonfoodbank.org) and [6AI](https://6aiatx.com/) also joining.
- Fellowship: the Build Forward Launch Fellowship is a free, online summer tech fellowship (June 12 to August 14, 2027) where winning teams meet weekly with a mentor to turn their project into a real product for a nonprofit.
- [Join the interest list or register](${join})

## Links

- [Build Forward homepage](${SITE_URL}/)
- [Instagram](https://www.instagram.com/build_forwardorg/)
- [LinkedIn](https://www.linkedin.com/company/buildforwardorg/)
`,
)
console.log(`prerendered dist/index.html (${html.length} bytes) + robots.txt, sitemap.xml, llms.txt for ${SITE_URL}`)
