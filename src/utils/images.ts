import { IMAGE_MANIFEST } from '../data/imageManifest'
import type { Property, Room } from '../types'

/** Chemin d'un fichier du dossier `public/`, compatible avec un déploiement dans un sous-dossier. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const PRESENT = new Set<string>(IMAGE_MANIFEST)

/**
 * URL d'une photo de `public/` uniquement si le fichier existe vraiment.
 * Sinon `undefined` : l'interface affiche alors un cadre de remplacement, sans requête 404.
 */
export const imageIfPresent = (path: string): string | undefined => (PRESENT.has(path) ? asset(path) : undefined)

/** Vignette d'une destination (`images/<id>-destination.jpg`). */
export const destinationImage = (id: string): string | undefined => imageIfPresent(`images/${id}-destination.jpg`)

/** Grande photo d'une destination (`images/<id>.jpg`), à défaut la vignette. */
export const destinationHero = (id: string): string | undefined =>
  imageIfPresent(`images/${id}.jpg`) ?? destinationImage(id)

const GALLERY = [
  { key: 'patio', label: 'Le patio' },
  { key: 'salon', label: 'Le salon' },
  { key: 'chambre', label: 'Une chambre' },
  { key: 'terrasse', label: 'La terrasse' },
  { key: 'petit-dejeuner', label: 'Le petit-déjeuner' },
]

export interface GalleryImage {
  src?: string
  label: string
}

export function galleryFor(property: Property): GalleryImage[] {
  return GALLERY.map((g) => ({
    src: imageIfPresent(`images/properties/${property.id}/${g.key}.jpg`),
    label: `${property.name} — ${g.label}`,
  }))
}

/** Photo de couverture : 1re photo de la galerie, sinon `images/<id>.jpg` si elle existe. */
export function coverFor(property: Property): GalleryImage {
  const first = galleryFor(property)[0]
  return { ...first, src: first.src ?? imageIfPresent(`images/${property.id}.jpg`) }
}

// Noms de fichiers propres à certaines chambres (Sahrai).
const ROOM_FILES: Record<string, string> = {
  'sahrai-standard': 'Chambre-andalou.jpg',
  'sahrai-deluxe': 'Deluxe.jpg',
  'sahrai-suite-junior': 'Suite-Junior.jpg',
  'sahrai-familiale': 'Familiale.jpg',
}

export function roomImage(room: Room): string | undefined {
  const slug = room.id.slice(room.propertyId.length + 1)
  const file = ROOM_FILES[room.id] ?? `${slug}.jpg`
  return imageIfPresent(`images/properties/${room.propertyId}/rooms/${file}`)
}
