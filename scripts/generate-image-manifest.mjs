// Génère src/data/imageManifest.ts : la liste des photos réellement présentes dans public/images.
// Lancé automatiquement avant `npm run dev` et `npm run build` : déposez une photo, elle est prise en compte.
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = 'public'
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const files = walk(join(root, 'images'))
  .filter((f) => exts.has(f.slice(f.lastIndexOf('.')).toLowerCase()))
  .map((f) => relative(root, f).split('\\').join('/'))
  .sort()

const body = `// Fichier généré par scripts/generate-image-manifest.mjs — ne pas modifier à la main.
export const IMAGE_MANIFEST: string[] = ${JSON.stringify(files, null, 2)}
`
writeFileSync('src/data/imageManifest.ts', body)
console.log(`imageManifest.ts : ${files.length} images`)
