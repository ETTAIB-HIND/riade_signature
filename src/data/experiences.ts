import type { Experience } from '../types'

// Prix en MAD (convertis par le sélecteur de devise). Photos : images/experiences/<id>.jpg (à ajouter).
export const experiences: Experience[] = [
  {
    id: 'cuisine',
    title: 'Cuisine marocaine',
    text: "Du marché au tajine : une matinée avec la cuisinière de la maison pour apprendre les gestes d'une cuisine de famille.",
    priceMAD: 450,
    priceNote: 'par adulte',
    imageLabel: 'Atelier de cuisine marocaine',
  },
  {
    id: 'medina',
    title: 'Visites guidées de la médina',
    text: "Un guide local vous ouvre les ruelles, les ateliers et les fontaines que les circuits habituels ne montrent pas.",
    priceMAD: 300,
    priceNote: 'par adulte',
    imageLabel: 'Ruelle de la médina',
  },
  {
    id: 'desert',
    title: 'Expérience dans le désert',
    text: "Dromadaires au coucher du soleil, nuit sous tente, dîner et musique gnaoua au pied des dunes de l'Erg Chebbi.",
    priceMAD: 1800,
    priceNote: 'par adulte',
    imageLabel: "Dunes de l'Erg Chebbi",
  },
  {
    id: 'hammam',
    title: 'Hammam & bien-être',
    text: "Gommage au savon noir et massage à l'huile d'argan, dans un hammam traditionnel ou dans le spa de la maison.",
    priceMAD: 350,
    priceNote: 'par adulte',
    imageLabel: 'Hammam traditionnel',
  },
  {
    id: 'ateliers',
    title: 'Ateliers artisanaux',
    text: "Zellige, poterie, tissage ou travail du cuir : une demi-journée aux côtés d'un maître artisan.",
    priceMAD: 380,
    priceNote: 'par adulte',
    imageLabel: 'Atelier de zellige',
  },
  {
    id: 'diner-toit',
    title: 'Dîner sur la terrasse',
    text: "Un menu de saison servi à la lueur des lanternes, face aux toits de la médina.",
    priceMAD: 280,
    priceNote: 'par adulte',
    imageLabel: 'Dîner sur la terrasse',
  },
  {
    id: 'excursions',
    title: 'Excursions guidées',
    text: "Cascades, vallées, villages berbères : des journées à la carte, avec chauffeur-guide privé.",
    priceMAD: 650,
    priceNote: 'par adulte',
    imageLabel: 'Excursion dans le Haut Atlas',
  },
]
