// Tells IndexNow (Bing and others) which URLs changed. Run after a deploy: npm run indexnow [-- /path ...]
// The key is public by design. It must match public/<key>.txt, which is served from the site root.
import { SITE_URL } from '../site.config.js'

const key = '7f538c80d089680560d51dd05a3acb82'
const keyLocation = `${SITE_URL}/${key}.txt`
const paths = process.argv.slice(2)
const urlList = (paths.length ? paths : ['/']).map((p) => new URL(p, SITE_URL).href)

const hosted = await fetch(keyLocation)
if (!hosted.ok || (await hosted.text()) !== key) throw new Error(`indexnow: ${keyLocation} is not serving the key (HTTP ${hosted.status}). Deploy first.`)

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation, urlList }),
})
console.log(`IndexNow HTTP ${res.status} for ${urlList.join(', ')}`, await res.text())
if (res.status !== 200 && res.status !== 202) process.exitCode = 1
