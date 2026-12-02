import { toneSeed } from '../utils/seed'

export interface SampleReview {
  author: string
  month: string
  rating: number
  text: string
}

// AVIS D'EXEMPLE (fictifs) : une réserve de textes génériques attribuée de façon stable à chaque maison.
const POOL: SampleReview[] = [
  { author: 'Camille', month: 'mars', rating: 5, text: "Un accueil d'une grande délicatesse. Le patio, le thé à la menthe en arrivant : on s'est tout de suite senti chez soi." },
  { author: 'Jonas', month: 'novembre', rating: 5, text: "Chambre très calme, literie parfaite et un petit-déjeuner généreux. L'équipe a pensé à tout, discrètement." },
  { author: 'Nadia', month: 'avril', rating: 4, text: "Une maison pleine de caractère et très bien située. Quelques marches à prévoir avec les valises, mais le jeu en vaut la chandelle." },
  { author: 'Pieter', month: 'octobre', rating: 5, text: "La terrasse au coucher du soleil restera mon meilleur souvenir. Conseils de visite précieux de la part des hôtes." },
  { author: 'Inès', month: 'février', rating: 5, text: "Cuisine délicieuse et service attentionné. Nous avons réservé un dîner et un hammam, deux très bonnes idées." },
  { author: 'Tom', month: 'mai', rating: 4, text: "Très beau lieu, personnel adorable. Nous reviendrons, en prenant cette fois une chambre avec terrasse." },
]

export function reviewsFor(propertyId: string): SampleReview[] {
  const start = toneSeed(propertyId) % POOL.length
  return [0, 1, 2].map((i) => POOL[(start + i * 2) % POOL.length])
}
