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

const { render, faqJsonLd, eventJsonLd, faq: questions, tracks } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

// 1. the page
let html = readFileSync(dist('index.html'), 'utf8')
const mount = '<div id="root"></div>'
if (!html.includes(mount) || !html.includes('<!--faq-jsonld-->') || !html.includes('<!--event-jsonld-->')) throw new Error('prerender: index.html is missing the root div or a structured-data marker')
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
html = html.replace(mount, () => `<div id="root">${render()}</div>`).replace('<!--faq-jsonld-->', () => ld(faqJsonLd())).replace('<!--event-jsonld-->', () => ld(eventJsonLd()))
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

> Build Forward is a free, online, student-run hackathon. In the Houston Challenge 2027, teams of 1 to 6 students from anywhere in the world build real tools for Houston nonprofits.

- Who can join: any currently enrolled middle school, high school or college student, including homeschool and GED programs, anywhere in the world. No coding experience needed.
- Cost: free. No purchase required.
- Team size: 1 to 6 students. Solo entries are welcome.
- Volunteer hours: students earn verified volunteer hours for time spent on a nonprofit challenge.
- Organizer: Build Forward, a student-run organization in Houston, Texas, fiscally sponsored by Hack Club, a 501(c)(3) nonprofit.
- [Official rulebook (PDF)](${SITE_URL}/rulebook/Build-Forward-Rulebook.pdf)
- [Join the interest list or register](${join})

## Key dates (Central Time)

- Registration opens: January 4, 2027, 9:00 AM
- Opening ceremony: January 24, 2027, 5:30 PM
- Build period: January 25 (challenges released, 9:00 AM) to March 27, 2027
- Team-building session: February 20. Optional check-in: March 6. Submission Q&A: March 20
- Submission deadline: March 27, 2027, 11:59 PM
- Finalists notified: April 8. Live online pitches: April 10. Winners announced: April 11
- Launch Fellowship: June 12 to August 14, 2027, a free online program where winning teams keep building with a mentor

## Challenges

${tracks.filter((t) => t.partner).map((t) => `- [${t.partner}](${t.url}): ${t.name}. ${t.text}`).join('\n')}

## Judging

Every entry is scored by at least two judges on four criteria worth 25% each: impact for the nonprofit, technical execution, creativity and originality, and usability and clarity.

## Questions and answers

${questions.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Links

- [Build Forward homepage](${SITE_URL}/)
- [Instagram](https://www.instagram.com/build_forwardorg/)
- [LinkedIn](https://www.linkedin.com/company/buildforwardorg/)
`,
)
console.log(`prerendered dist/index.html (${html.length} bytes) + robots.txt, sitemap.xml, llms.txt for ${SITE_URL}`)
