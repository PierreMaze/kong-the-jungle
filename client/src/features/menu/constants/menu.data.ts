import type { MenuCategoryData } from '@/constants/menuCategory.types'

export const MENU_CATEGORIES: MenuCategoryData[] = [
  {
    id: 'entrees',
    title: 'Entrées',
    dishes: [
      { name: 'Tartare de bœuf', description: 'Coupé au couteau, condiments maison', price: '16€' },
      { name: 'Burrata jungle', description: 'Burrata crémeuse, tomates confites, basilic', price: '14€' },
      { name: 'Gyozas croustillants', description: 'Farcis au poulet, sauce soja-gingembre', price: '13€' },
    ],
  },
  {
    id: 'plats',
    title: 'Plats',
    dishes: [
      { name: 'Bao bun bœuf braisé', description: 'Slaw croquant, sauce hoisin', price: '22€' },
      { name: 'Poke bowl saumon', description: 'Riz vinaigré, avocat, edamame, sésame', price: '21€' },
      { name: 'Black burger Kong', description: 'Pain charbon, cheddar affiné, oignons confits', price: '19€' },
    ],
  },
  {
    id: 'boissons',
    title: 'Boissons',
    dishes: [
      { name: 'Cocktail signature Bodega', description: 'Rhum ambré, passion, gingembre', price: '13€' },
      { name: 'Sélection de vins', description: 'Rouge, blanc ou rosé, verre ou bouteille', price: 'dès 7€' },
      { name: 'Mocktail jungle', description: 'Fruits exotiques, sans alcool', price: '9€' },
    ],
  },
]
