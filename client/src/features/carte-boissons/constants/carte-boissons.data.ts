import type { MenuCategoryData } from '@/constants/menuCategory.types'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

export const CLUB_DRINK_CATEGORIES: MenuCategoryData[] = [
  {
    id: 'cocktails',
    title: 'Cocktails signature',
    dishes: [
      {
        name: IS_BEFORE_BORDELAIS ? 'Fizz hibiscus' : 'Kong Fizz',
        description: 'Gin, fleur d’hibiscus, citron vert, tonic',
        price: '15€',
      },
      {
        name: IS_BEFORE_BORDELAIS ? 'Whisky Sour passion' : 'Jungle Sour',
        description: 'Whisky, passion, blanc d’œuf, angostura',
        price: '15€',
      },
      { name: 'Néon Mule', description: 'Vodka, gingembre, citron vert, ginger beer', price: '14€' },
    ],
  },
  {
    id: 'champagne',
    title: 'Champagne & bulles',
    dishes: [
      { name: 'Coupe de champagne', description: 'Sélection de la maison', price: '14€' },
      { name: 'Bouteille de champagne', description: 'Service à table, carré ou bar', price: 'dès 120€' },
      { name: 'Magnum sur demande', description: 'Formats disponibles pour les carrés', price: 'sur devis' },
    ],
  },
  {
    id: 'spiritueux',
    title: 'Spiritueux',
    dishes: [
      { name: 'Vodka premium', description: 'Bouteille avec mixers et glace', price: 'dès 130€' },
      { name: 'Whisky premium', description: 'Bouteille avec mixers et glace', price: 'dès 140€' },
      { name: 'Rhum premium', description: 'Bouteille avec mixers et glace', price: 'dès 130€' },
    ],
  },
]
