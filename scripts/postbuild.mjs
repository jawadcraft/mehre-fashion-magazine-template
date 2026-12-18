import fs from 'node:fs'
import path from 'node:path'

/**
 * Post-build: copy the SPA shell to 404.html and disable Jekyll.
 * Real per-route HTML files are written by scripts/prerender.mjs.
 */
const dist = 'dist'
const index = path.join(dist, 'index.html')
if (!fs.existsSync(index)) {
  throw new Error('dist/index.html not found. Run the Vite build first.')
}
fs.copyFileSync(index, path.join(dist, '404.html'))
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
console.log('postbuild: wrote 404.html and .nojekyll (prerender writes route HTML)')
