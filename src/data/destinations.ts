import type { Destination } from '../types'

export const destinations: Destination[] = [
  {
    id: 'marrakech',
    name: 'Marrakech',
    region: 'Marrakech-Safi',
    category: 'impériale',
    tagline: 'La ville ocre',
    description:
      "Une ville de pisé rose où les riads gardent le silence dès que la porte se referme. Le vacarme reste dans la rue ; dans le patio, il n'y a que l'ombre et l'eau.",
    imageLabel: 'Patio et fontaine, Médina de Marrakech',
  },
  {
    id: 'fes',
    name: 'Fès',
    region: 'Fès-Meknès',
    category: 'impériale',
    tagline: 'La médina des artisans',
    description:
      "La plus vaste médina piétonne du monde, faite de medersas, d'ateliers de zellige et de tanneries. On y vient pour marcher lentement et se perdre exprès.",
    imageLabel: 'Toits de Fès el-Bali',
  },
  {
    id: 'chefchaouen',
    name: 'Chefchaouen',
    region: 'Tanger-Tétouan',
    category: 'montagne',
    tagline: 'La ville bleue',
    description:
      "Des ruelles chaulées de bleu, accrochées au flanc du Rif. L'air est frais, le pas ralentit, et les terrasses restent ouvertes tard dans la soirée.",
    imageLabel: 'Ruelle bleue, Médina de Chefchaouen',
  },
  {
    id: 'essaouira',
    name: 'Essaouira',
    region: 'Marrakech-Safi',
    category: 'côte',
    tagline: 'La cité des alizés',
    description:
      "Des remparts face à l'Atlantique, le vent d'alizé et la criée du port. Une médina blanche et bleue, tournée vers la mer, qui vit au rythme des marées.",
    imageLabel: 'Remparts et Atlantique, Essaouira',
  },
  {
    id: 'merzouga',
    name: 'Merzouga',
    region: 'Drâa-Tafilalet',
    category: 'désert',
    tagline: 'Le désert à perte de vue',
    description:
      "Aux portes de l'Erg Chebbi, des dunes qui changent de couleur toutes les heures. Le luxe, ici, tient au silence et à l'épaisseur du ciel la nuit.",
    imageLabel: "Dunes de l'Erg Chebbi",
  },
  {
    id: 'casablanca',
    name: 'Casablanca',
    region: 'Casablanca-Settat',
    category: 'côte',
    tagline: "L'Atlantique et l'Art déco",
    description:
      "Façades Art déco, avenues larges et corniche battue par les vagues. Une capitale économique sans prétention, qu'on découvre mieux hors des itinéraires de médina.",
    imageLabel: "Corniche d'Ain Diab, Casablanca",
  },
  {
    id: 'rabat',
    name: 'Rabat',
    region: 'Rabat-Salé-Kénitra',
    category: 'impériale',
    tagline: 'La capitale sereine',
    description:
      "Une capitale à taille humaine, entre la kasbah des Oudayas, les jardins andalous et l'estuaire du Bou Regreg. Rabat se visite sans hâte, loin de l'agitation des grandes médinas.",
    imageLabel: 'Kasbah des Oudayas, Rabat',
  },
  {
    id: 'tangier',
    name: 'Tanger',
    region: 'Tanger-Tétouan-Al Hoceïma',
    category: 'côte',
    tagline: 'La porte du détroit',
    description:
      "Entre Atlantique et Méditerranée, une ville de lumière blanche qui a toujours attiré écrivains et voyageurs. Ruelles de la médina, cafés d'une autre époque, terrasses face à l'Europe.",
    imageLabel: 'Médina et baie de Tanger',
  },
  {
    id: 'agadir',
    name: 'Agadir',
    region: 'Souss-Massa',
    category: 'côte',
    tagline: 'Le soleil toute l’année',
    description:
      "Une grande baie de sable fin, un climat doux en toute saison et l'arrière-pays de l'Anti-Atlas à portée de route. Agadir est la halte idéale pour ralentir au bord de l'océan.",
    imageLabel: "La baie d'Agadir",
  },
  {
    id: 'ouarzazate',
    name: 'Ouarzazate',
    region: 'Drâa-Tafilalet',
    category: 'désert',
    tagline: 'La porte du Sud',
    description:
      "Aux pieds du Haut Atlas, des kasbahs de pisé, la vallée du Dadès et le ksar d'Aït Ben Haddou. Une étape de lumière et de silence, sur la route des dunes.",
    imageLabel: 'Kasbah et palmeraie, Ouarzazate',
  },
  {
    id: 'taroudant',
    name: 'Taroudant',
    region: 'Souss-Massa',
    category: 'médina',
    tagline: 'La petite Marrakech',
    description:
      "Des remparts de terre ocre intacts, un souk d'artisans et le parfum de l'huile d'argan. Une médina authentique et paisible, restée à l'écart des circuits touristiques.",
    imageLabel: 'Remparts de Taroudant',
  },
  {
    id: 'dakhla',
    name: 'Dakhla',
    region: 'Dakhla-Oued Ed-Dahab',
    category: 'côte',
    tagline: 'Entre lagune et désert',
    description:
      "Une presqu'île où le désert rencontre l'océan : lagune turquoise, vent régulier, dunes qui plongent dans l'eau. Un bout du monde pour le kitesurf, la pêche et les couchers de soleil.",
    imageLabel: 'Lagune de Dakhla',
  },
]
