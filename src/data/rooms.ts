import type { Room, RoomType } from '../types'
import { properties } from './properties'

interface RoomTemplate {
  type: RoomType
  slug: string
  multiplier: number
  capacity: number
  size: number
  beds: string
  nameOf: (motif: string) => string
  descriptionOf: (view: string) => string
  amenities: string[]
}

// Identité propre à chaque maison : motif (nom des chambres) et vue.
const IDENTITY: Record<string, { motif: string; view: string }> = {
  yasmina: { motif: 'Orangers', view: 'le patio et ses orangers' },
  anika: { motif: 'Cèdre', view: 'la fontaine du patio' },
  elfenn: { motif: 'Galerie', view: 'le patio des œuvres' },
  sahrai: { motif: 'Andalou', view: 'le jardin andalou' },
  babman: { motif: 'Minaret', view: 'les toits de la médina et ses minarets' },
  bluepearl: { motif: 'Indigo', view: 'les ruelles bleues et les crêtes du Rif' },
  rifhouse: { motif: 'Olivier', view: "le jardin d'oliviers" },
  ocean: { motif: 'Alizé', view: 'la baie et les remparts' },
  medinaessa: { motif: 'Thuya', view: 'la ruelle et le port' },
  dunecamp: { motif: 'Dune', view: "les dunes de l'Erg Chebbi" },
  kasbahmerz: { motif: 'Palmier', view: 'la palmeraie' },
  artdeco: { motif: 'Jazz', view: 'le boulevard et ses façades Art déco' },
  corniche: { motif: 'Atlantique', view: "l'océan" },
  rabat: { motif: 'Oudaya', view: "le patio et sa fontaine" },
  tangier: { motif: 'Détroit', view: 'le détroit de Gibraltar' },
  agadir: { motif: 'Baie', view: 'le jardin et la baie' },
  ouarzazate: { motif: 'Atlas', view: 'la palmeraie et les crêtes du Haut Atlas' },
  taroudant: { motif: 'Argan', view: 'le patio et les remparts' },
  dakhla: { motif: 'Lagune', view: 'la lagune et le désert' },
}

const BASE_AMENITIES = [
  'Petit-déjeuner inclus',
  'Climatisation',
  'Wi-Fi haut débit',
  'Salle de bain privative',
  'Produits de toilette artisanaux',
  'Coffre-fort',
]

const TEMPLATES: RoomTemplate[] = [
  {
    type: 'Standard',
    slug: 'standard',
    multiplier: 1,
    capacity: 2,
    size: 20,
    beds: 'Lit 140×190',
    nameOf: (m) => `Chambre ${m}`,
    descriptionOf: (v) =>
      `Une chambre intime de 20 m², tournée vers ${v}. Lit 140×190, linge de coton, salle de bain en tadelakt : l'essentiel, soigneusement fait.`,
    amenities: BASE_AMENITIES,
  },
  {
    type: 'Deluxe',
    slug: 'deluxe',
    multiplier: 1.35,
    capacity: 2,
    size: 28,
    beds: 'Lit king 180×200',
    nameOf: (m) => `Deluxe ${m}`,
    descriptionOf: (v) =>
      `Plus ample, avec un coin salon installé près de la fenêtre. Lit king 180×200, vue sur ${v} et une lumière douce en fin de journée.`,
    amenities: [...BASE_AMENITIES, 'Coin salon', 'Minibar', 'Peignoirs et chaussons'],
  },
  {
    type: 'Suite Junior',
    slug: 'suite-junior',
    multiplier: 1.8,
    capacity: 3,
    size: 38,
    beds: 'Lit king + banquette',
    nameOf: (m) => `Suite Junior ${m}`,
    descriptionOf: (v) =>
      `Une suite de 38 m² avec terrasse privée sur ${v}. Lit king, banquette pour un troisième voyageur et grande salle de bain avec douche à l'italienne.`,
    amenities: [
      ...BASE_AMENITIES,
      'Terrasse privée',
      'Banquette convertible',
      'Plateau de thé à la menthe',
      'Peignoirs et chaussons',
    ],
  },
  {
    type: 'Familiale',
    slug: 'familiale',
    multiplier: 2.1,
    capacity: 4,
    size: 46,
    beds: '1 lit king + 2 lits simples',
    nameOf: (m) => `Familiale ${m}`,
    descriptionOf: (v) =>
      `Pensée pour quatre : un lit king et deux lits simples répartis sur deux espaces, deux salles de bain, de quoi vivre à plusieurs sans se gêner. Fenêtres sur ${v}.`,
    amenities: [
      ...BASE_AMENITIES,
      'Deux salles de bain',
      'Lits supplémentaires pour enfants',
      'Dressing',
      'Jeux de société',
    ],
  },
]

export const rooms: Room[] = properties.flatMap((property) => {
  const identity = IDENTITY[property.id]
  return TEMPLATES.map<Room>((t) => ({
    id: `${property.id}-${t.slug}`,
    propertyId: property.id,
    name: t.nameOf(identity.motif),
    type: t.type,
    description: t.descriptionOf(identity.view),
    capacity: t.capacity,
    beds: t.beds,
    size: t.size,
    price: Math.round((property.minPrice * t.multiplier) / 10) * 10,
    amenities: t.amenities,
  }))
})
