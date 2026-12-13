import fs from 'node:fs'
import path from 'node:path'

const read = (file) => fs.readFileSync(file, 'utf8')
const unique = (items) => [...new Set(items)]

const articleFiles = fs
  .readdirSync('src/data/articles')
  .filter((file) => file.endsWith('.ts') && file !== 'index.ts')
  .map((file) => `src/data/articles/${file}`)
const articleSlugs = unique(
  articleFiles.flatMap((file) =>
    [...read(file).matchAll(/^\s*slug: '([^']+)'/gm)].map((match) => match[1]),
  ),
)

const categoryPaths = unique(
  [...read('src/data/categories.ts').matchAll(/^\s*path: '(\/[^']+)'/gm)].map(
    (match) => match[1],
  ),
)

const authorSlugs = unique(
  [...read('src/data/authors.ts').matchAll(/^\s*slug: '([^']+)'/gm)].map((m) => m[1]),
)
const designerSlugs = unique(
  [...read('src/data/designers.ts').matchAll(/^\s*slug: '([^']+)'/gm)].map((m) => m[1]),
)
const brandSlugs = unique(
  [...read('src/data/brands.ts').matchAll(/^\s*slug: '([^']+)'/gm)].map((m) => m[1]),
)
const guideSlugs = unique(
  [...read('src/data/products.ts').matchAll(/^\s*slug: '([^']+)'/gm)].map((m) => m[1]),
)
const issueSlugs = unique(
  [...read('src/data/magazineIssues.ts').matchAll(/^\s*slug: '([^']+)'/gm)].map((m) => m[1]),
)

const sourceFiles = []
const walk = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) sourceFiles.push(full)
  }
}
walk('src')
const source = sourceFiles.map((file) => read(file)).join('\n')

const checkRefs = (pattern, list, label) => {
  const refs = unique([...source.matchAll(pattern)].map((match) => match[1])).filter(
    (ref) => ref !== ':slug' && ref !== '$' && ref !== '',
  )
  const missing = refs.filter((ref) => !list.includes(ref))
  console.log(`${label}: ${refs.length} refs, ${missing.length} missing${missing.length ? ` → ${missing.join(', ')}` : ''}`)
}

checkRefs(/\/stories\/([a-z0-9-]+)/g, articleSlugs, 'story links')
checkRefs(/\/authors\/([a-z0-9-]+)/g, authorSlugs, 'author links')
checkRefs(/\/designers\/([a-z0-9-]+)/g, designerSlugs, 'designer links')
checkRefs(/\/brands\/([a-z0-9-]+)/g, brandSlugs, 'brand links')
checkRefs(/\/shopping-guides\/([a-z0-9-]+)/g, guideSlugs, 'guide links')
checkRefs(/\/covers\/([a-z0-9-]+)/g, issueSlugs, 'issue links')

const categoryRefs = unique(
  [...source.matchAll(/(?:to=|\()['"]\/(fashion|beauty|lifestyle|culture|wellness)\/([a-z0-9-]+)/g)].map(
    (match) => `/${match[1]}/${match[2]}`,
  ),
)
const missingCategories = categoryRefs.filter((ref) => !categoryPaths.includes(ref))
console.log(
  `category links: ${categoryRefs.length} refs, ${missingCategories.length} missing${
    missingCategories.length ? ` → ${missingCategories.join(', ')}` : ''
  }`,
)

const imageRefs = unique(
  [...source.matchAll(/\/assets\/images\/[A-Za-z0-9_\-/]+\.(?:webp|jpg|png|svg)/g)].map(
    (match) => match[0],
  ),
)
const missingImages = imageRefs.filter(
  (image) => !fs.existsSync(path.join('public', image.replace(/^\//, ''))),
)
console.log(
  `images: ${imageRefs.length} refs, ${missingImages.length} missing${
    missingImages.length ? ` → ${missingImages.join(', ')}` : ''
  }`,
)

const featuredRefs = unique(
  [...read('src/data/categories.ts').matchAll(/featuredSlug: '([^']+)'/g)].map((m) => m[1]),
)
console.log(
  `category featuredSlug: ${featuredRefs.length} refs, ${featuredRefs.filter((s) => !articleSlugs.includes(s)).length} missing`,
)
const issueFeaturedRefs = unique(
  [...read('src/data/magazineIssues.ts').matchAll(/^\s*'([a-z0-9-]+)',/gm)].map((m) => m[1]),
).filter((s) => s.includes('-') && !s.startsWith('issue-'))
const missingIssueRefs = issueFeaturedRefs.filter((slug) => !articleSlugs.includes(slug))
console.log(`issue story refs missing: ${missingIssueRefs.length}`, missingIssueRefs)

console.log('\nCounts')
console.log('articles', articleSlugs.length)
console.log('categories', categoryPaths.length)
console.log('authors', authorSlugs.length)
console.log('designers', designerSlugs.length)
console.log('brands', brandSlugs.length)
console.log('guides', guideSlugs.length)
console.log('issues', issueSlugs.length)

const allImages = []
const walkImages = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) walkImages(full)
    else if (/\.(webp|jpg|png|svg)$/.test(entry.name)) allImages.push(full)
  }
}
walkImages('public/assets/images')
const unused = allImages.filter(
  (file) => !imageRefs.includes('/' + file.replace(/\\/g, '/').replace(/^public\//, '')),
)
console.log(`image files: ${allImages.length}, unreferenced: ${unused.length}`)
if (unused.length) console.log(unused.map((file) => file.replace(/\\/g, '/')).join('\n'))
