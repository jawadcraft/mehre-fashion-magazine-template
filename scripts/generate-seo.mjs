import fs from 'node:fs'
import path from 'node:path'

const read = (file) => fs.readFileSync(file, 'utf8')
const uniq = (items) => [...new Set(items)]

const slugMatches = (content) =>
  [...content.matchAll(/^\s*slug: '([^']+)'/gm)].map((match) => match[1])

const articleFiles = fs
  .readdirSync('src/data/articles')
  .filter((file) => file.endsWith('.ts') && file !== 'index.ts')

const articleSlugs = uniq(
  articleFiles.flatMap((file) => slugMatches(read(path.join('src/data/articles', file)))),
)
const categoryPaths = uniq(
  [...read('src/data/categories.ts').matchAll(/^\s*path: '(\/[^']+)'/gm)].map(
    (match) => match[1],
  ),
)
const authorSlugs = slugMatches(read('src/data/authors.ts'))
const designerSlugs = slugMatches(read('src/data/designers.ts'))
const brandSlugs = slugMatches(read('src/data/brands.ts'))
const guideSlugs = slugMatches(read('src/data/products.ts'))
const issueSlugs = slugMatches(read('src/data/magazineIssues.ts'))
const legalSlugs = slugMatches(read('src/data/legal.ts'))
const infoSlugs = slugMatches(read('src/data/site.ts'))

const staticPaths = [
  '/',
  '/stories',
  '/featured',
  '/trending',
  '/editors-picks',
  '/covers',
  '/authors',
  '/designers',
  '/brands',
  '/shopping-guides',
  '/search',
  '/newsletter',
  '/newsletter/success',
  '/newsletter/preferences',
  '/about',
  '/editorial-team',
  '/contact',
  '/advertise',
  '/write-for-us',
  '/partnerships',
  '/press',
  '/careers',
  '/saved',
  '/entertainment',
  '/celebrity',
]

const paths = uniq([
  ...staticPaths,
  ...categoryPaths,
  ...articleSlugs.map((slug) => `/stories/${slug}`),
  ...authorSlugs.map((slug) => `/authors/${slug}`),
  ...designerSlugs.map((slug) => `/designers/${slug}`),
  ...brandSlugs.map((slug) => `/brands/${slug}`),
  ...guideSlugs.map((slug) => `/shopping-guides/${slug}`),
  ...issueSlugs.map((slug) => `/covers/${slug}`),
  ...legalSlugs.map((slug) => `/${slug}`),
  ...infoSlugs.map((slug) => `/${slug}`),
]).sort()

const domain = 'https://jawadiftikhar-dev.github.io/mehre-fashion-magazine'

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (route) => `  <url>
    <loc>${domain}${route}</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/stories/') ? '0.7' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${domain}/sitemap.xml
`

fs.writeFileSync('public/sitemap.xml', sitemap)
fs.writeFileSync('public/robots.txt', robots)
console.log(`sitemap: ${paths.length} routes`)
console.log(`articles: ${articleSlugs.length}, categories: ${categoryPaths.length}`)
