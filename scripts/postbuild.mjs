import fs from 'node:fs'
import path from 'node:path'

const dist = 'dist'
const index = path.join(dist, 'index.html')
const notFound = path.join(dist, '404.html')

if (!fs.existsSync(index)) {
  throw new Error('dist/index.html not found. Run the Vite build first.')
}

fs.copyFileSync(index, notFound)
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
console.log('postbuild: created dist/404.html and dist/.nojekyll')
