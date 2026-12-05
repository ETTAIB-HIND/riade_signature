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
    id: 'merzouga',
    name: 'Merzouga',
    region: 'Drâa-Tafilalet',
    category: 'désert',
    tagline: 'Le désert à perte de vue',
    description:
      "Aux portes de l'Erg Chebbi, des dunes qui changent de couleur toutes les heures. Le luxe, ici, tient au silence et à l'épaisseur du ciel la nuit.",
    imageLabel: "Dunes de l'Erg Chebbi",
  },
  
  
  
]
