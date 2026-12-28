# Build Forward

The site at https://buildforwardhacks.xyz/. React and Vite, prerendered to static HTML, on Firebase Hosting.

## Deploy

The Firebase project `build-forward-nonprofit` has two Hosting sites:

| Target | Site | Serves |
| --- | --- | --- |
| `content` | `buildforwardhacks-xyz` | The website (`dist/`) |
| `redirect` | `build-forward-nonprofit` (the default site) | Only a 301 to https://buildforwardhacks.xyz/ |

Never deploy `dist/` to the default site. That replaces the 301 and puts a duplicate of the site back on web.app.

1. Put `VITE_FIREBASE_API_KEY` in `.env.local` (see `.env.example`). Without it the build still succeeds, but the live page gets no Firebase key.
2. Commit first. The sitemap's `lastmod` is the date of the last commit that touched the site's source.
3. Run `npm run deploy`. It builds, then deploys the `content` target only.
4. Run `npm run indexnow` to tell Bing and other IndexNow search engines that the homepage changed. For other pages, pass their paths: `npm run indexnow -- /some-page`.

The IndexNow key is `7f538c80d089680560d51dd05a3acb82`, served from `public/7f538c80d089680560d51dd05a3acb82.txt`. It is public by design. If you replace it, change the file and `scripts/indexnow.mjs` together.
