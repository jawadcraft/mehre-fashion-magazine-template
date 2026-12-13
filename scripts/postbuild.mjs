import fs from 'node:fs'
import path from 'node:path'

const dist = 'dist'
const index = path.join(dist, 'index.html')
const notFound = path.join(dist, '404.html')
const sitemap = path.join(dist, 'sitemap.xml')

if (!fs.existsSync(index)) {
  throw new Error('dist/index.html not found. Run the Vite build first.')
}

fs.copyFileSync(index, notFound)
fs.writeFileSync(path.join(dist, '.nojekyll'), '')

/**
 * GitHub Pages has no SPA rewrite. A copy of the app shell at each known
 * route path means direct links and crawlers get a 200 response instead of
 * the 404.html fallback. The client router still renders the real page.
 */
let routeShells = 0
if (fs.existsSync(sitemap)) {
  const xml = fs.readFileSync(sitemap, 'utf8')
  const html = fs.readFileSync(index, 'utf8')
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  const baseHref = html.match(/<base href="([^"]+)"/)?.[1] ?? '/'
  const baseSegments = new URL(baseHref, 'https://example.com').pathname
    .split('/')
    .filter(Boolean)

  for (const location of locations) {
    const url = new URL(location)
    const segments = url.pathname.split('/').filter(Boolean)
    if (segments.length <= baseSegments.length) continue

    // Remove the repository base path, e.g. "mehre-fashion-magazine".
    const route = segments.slice(baseSegments.length).join('/')
    if (!route || route.includes('.')) continue

    const folder = path.join(dist, route)
    fs.mkdirSync(folder, { recursive: true })
    fs.writeFileSync(path.join(folder, 'index.html'), html)
    routeShells += 1
  }
}

console.log(
  `postbuild: created dist/404.html, dist/.nojekyll and ${routeShells} route shells`,
)
