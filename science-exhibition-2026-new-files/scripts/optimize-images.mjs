// Usage: npm run images
//
// Reads originals from   photos-raw/<event>/            (not committed, see .gitignore)
// Writes optimized WebP  public/events/<event>/<slug>.webp          (max 1600px, lightbox)
//                        public/events/<event>/<slug>-thumb.webp    (max 720px, grid)
//
// Why: phone photos are 4000px+ and ~1 MB each. Visitors on a mobile connection only
// need ~100 KB for the grid and ~250 KB when they open one full-screen.

import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { photos } from '../src/data/events/scienceExhibition2026.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const EVENT = 'science-exhibition-2026'
const inDir = path.join(root, 'photos-raw', EVENT)
const outDir = path.join(root, 'public', 'events', EVENT)

const FULL = 1600
const THUMB = 720

await mkdir(outDir, { recursive: true })

let failed = false
for (const p of photos) {
  const input = path.join(inDir, p.source)
  try {
    await stat(input)
  } catch {
    console.error(`MISSING  ${p.source}`)
    failed = true
    continue
  }

  // .rotate() with no args applies the EXIF orientation, then strips it,
  // so portrait phone photos are never sideways.
  const base = () => sharp(input).rotate()

  await base()
    .resize(FULL, FULL, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(outDir, `${p.slug}.webp`))

  const thumb = await base()
    .resize(THUMB, THUMB, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(path.join(outDir, `${p.slug}-thumb.webp`))

  const flag = thumb.width === p.w && thumb.height === p.h ? '' : `  !! update w/h in data file to ${thumb.width}x${thumb.height}`
  console.log(`ok  ${p.slug}  thumb ${thumb.width}x${thumb.height}${flag}`)
}

if (failed) process.exit(1)
