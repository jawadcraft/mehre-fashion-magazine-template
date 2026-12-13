import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve('public/assets/images')

const limits = {
  hero: { width: 1600, height: 1600 },
  covers: { width: 900, height: 1400 },
  authors: { width: 760, height: 1000 },
  designers: { width: 760, height: 1000 },
  promotional: { width: 1400, height: 1400 },
}

const walk = async (directory) => {
  const entries = await fs.readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else if (entry.name.endsWith('.webp')) files.push(full)
  }
  return files
}

const files = await walk(root)
let before = 0
let after = 0

for (const file of files) {
  const relative = path.relative(root, file)
  const folder = relative.split(path.sep)[0]
  const limit = limits[folder] ?? { width: 1400, height: 1800 }
  const input = await fs.readFile(file)
  before += input.length
  const image = sharp(input).rotate()
  const metadata = await image.metadata()
  const resized =
    (metadata.width ?? 0) > limit.width || (metadata.height ?? 0) > limit.height
      ? image.resize({ ...limit, fit: 'inside', withoutEnlargement: true })
      : image
  const output = await resized.webp({ quality: 80, effort: 6, smartSubsample: true }).toBuffer()
  after += output.length
  await fs.writeFile(file, output)
  console.log(`${relative}  ${(input.length / 1024).toFixed(0)} → ${(output.length / 1024).toFixed(0)} KB`)
}

console.log(`\nTotal: ${(before / 1024 / 1024).toFixed(1)} MB → ${(after / 1024 / 1024).toFixed(1)} MB`)

// Social share card — original MEHRÉ cover art with the publication wordmark.
const cover = path.join(root, 'covers/mehre-cover-issue-07.webp')
const base = await sharp(cover)
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .modulate({ brightness: 0.92, saturation: 0.92 })
  .toBuffer()

const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" x2="1">
      <stop offset="0" stop-color="#171614" stop-opacity="0.96"/>
      <stop offset="0.48" stop-color="#171614" stop-opacity="0.82"/>
      <stop offset="0.75" stop-color="#171614" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#171614" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <rect x="64" y="60" width="1" height="0" fill="#B79B67"/>
  <text x="64" y="98" font-family="Georgia, 'Times New Roman', serif" font-size="44" letter-spacing="7" fill="#F7F3EC">MEHR<tspan fill="#C7AC78">É</tspan></text>
  <text x="64" y="130" font-family="Arial, sans-serif" font-size="12" letter-spacing="5.5" fill="#B7AFA3">FASHION · BEAUTY · CULTURE · PAKISTAN</text>
  <line x1="64" y1="166" x2="520" y2="166" stroke="#B79B67" stroke-opacity="0.55"/>
  <text x="64" y="288" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#F7F3EC">Style has a story.</text>
  <text x="64" y="358" font-family="Georgia, 'Times New Roman', serif" font-size="62" font-style="italic" fill="#C7AC78">Make yours matter.</text>
  <text x="64" y="432" font-family="Arial, sans-serif" font-size="16" line-height="24" fill="#CFC6B8">A premium digital magazine for Pakistani fashion,</text>
  <text x="64" y="456" font-family="Arial, sans-serif" font-size="16" fill="#CFC6B8">beauty, culture and the life around them.</text>
  <line x1="64" y1="516" x2="1136" y2="516" stroke="#F7F3EC" stroke-opacity="0.2"/>
  <text x="64" y="556" font-family="Arial, sans-serif" font-size="12" letter-spacing="3" fill="#C7AC78">ISSUE 07 — THE CRAFT ISSUE</text>
  <text x="1136" y="556" text-anchor="end" font-family="Arial, sans-serif" font-size="12" letter-spacing="3" fill="#B7AFA3">MEHRE.EXAMPLE</text>
</svg>`)

await sharp(base)
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(root, 'promotional/mehre-social-card.jpg'))

const social = await fs.stat(path.join(root, 'promotional/mehre-social-card.jpg'))
console.log(`social card: ${(social.size / 1024).toFixed(0)} KB`)
