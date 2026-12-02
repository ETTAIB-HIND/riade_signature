import type { Testimonial } from '../types'

// AVIS D'EXEMPLE — textes fictifs rédigés pour la démonstration, signés de prénoms inventés.
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    author: 'Claire D.',
    origin: 'Lyon, France',
    stay: 'Riad Yasmine, Marrakech',
    rating: 5,
    quote:
      "Le calme du patio après l'agitation de la médina, un petit-déjeuner interminable sur la terrasse : on a prolongé d'une nuit.",
  },
  {
    id: 't2',
    author: 'Mark & Elena T.',
    origin: 'Toronto, Canada',
    stay: 'Riad Sahrai, Fès',
    rating: 5,
    quote:
      "Chaque détail est soigné sans jamais être ostentatoire. Le personnel nous a organisé une visite d'ateliers inoubliable.",
  },
  {
    id: 't3',
    author: 'Sofía R.',
    origin: 'Madrid, Espagne',
    stay: 'Erg Chebbi Luxury Camp, Merzouga',
    rating: 5,
    quote:
      "Une nuit sous les étoiles, un lever de soleil sur les dunes et un accueil d'une grande chaleur. Le Maroc que je cherchais.",
  },
]
