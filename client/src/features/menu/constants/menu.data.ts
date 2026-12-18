import type { MenuCategoryData } from '@/constants/menuCategory.types'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

/**
 * Cartes placeholder — à remplacer par les vraies cartes transmises par le client.
 * Deux cartes distinctes : La Bodega (bar & tapas, en soirée) et Le Restaurant (service à table).
 */

export const BODEGA_MENU: MenuCategoryData[] = [
  {
    id: 'tapas',
    title: 'Tapas',
    dishes: [
      { name: 'Croquetas jamón', description: 'Béchamel au jambon ibérique, chapelure dorée', price: '8€' },
      { name: 'Gyozas croustillants', description: 'Poulet, sauce soja-gingembre', price: '9€' },
      { name: 'Padrón grillés', description: 'Fleur de sel, huile d’olive', price: '7€' },
      { name: 'Patatas bravas', description: 'Sauce tomate épicée, aïoli', price: '7€' },
      { name: 'Boquerones', description: 'Anchois marinés, huile d’olive, persil', price: '8€' },
    ],
  },
  {
    id: 'planches',
    title: 'Planches',
    dishes: [
      { name: 'Ibérique', description: 'Bellota 24 mois, pain grillé', price: '16€' },
      { name: 'Fromages affinés', description: 'Sélection du moment, confiture', price: '14€' },
      {
        name: IS_BEFORE_BORDELAIS ? 'Mixte' : 'Mixte jungle',
        description: 'Charcuterie & fromages, à partager',
        price: '19€',
      },
    ],
  },
  {
    id: 'cocktails',
    title: 'Cocktails',
    dishes: [
      { name: 'Signature Bodega', description: 'Rhum ambré, passion, gingembre', price: '13€' },
      { name: 'Mezcal passion', description: 'Mezcal, fruit de la passion, citron vert', price: '12€' },
      {
        name: IS_BEFORE_BORDELAIS ? 'Mocktail exotique' : 'Mocktail jungle',
        description: 'Fruits exotiques, sans alcool',
        price: '9€',
      },
    ],
  },
]

export const RESTAURANT_MENU: MenuCategoryData[] = [
  {
    id: 'entrees',
    title: 'Entrées',
    dishes: [
      { name: 'Tartare de bœuf', description: 'Coupé au couteau, condiments maison', price: '16€' },
      {
        name: IS_BEFORE_BORDELAIS ? 'Burrata' : 'Burrata jungle',
        description: 'Burrata crémeuse, tomates confites, basilic',
        price: '14€',
      },
      { name: 'Ceviche du jour', description: 'Poisson mariné, lait de tigre, patate douce', price: '15€' },
      { name: 'Gyozas maison', description: 'Poulet, sauce soja-gingembre', price: '12€' },
    ],
  },
  {
    id: 'plats',
    title: 'Plats',
    dishes: [
      { name: 'Bao bun bœuf braisé', description: 'Slaw croquant, sauce hoisin', price: '22€' },
      { name: 'Poke bowl saumon', description: 'Riz vinaigré, avocat, edamame, sésame', price: '21€' },
      {
        name: IS_BEFORE_BORDELAIS ? 'Black burger' : 'Black burger Kong',
        description: 'Pain charbon, cheddar affiné, oignons confits',
        price: '19€',
      },
      { name: 'Curry vert légumes', description: 'Lait de coco, riz jasmin', price: '18€' },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    dishes: [
      { name: 'Mochi glacé', description: 'Trois parfums au choix', price: '8€' },
      { name: 'Cheesecake yuzu', description: 'Biscuit spéculoos, coulis d’agrumes', price: '9€' },
      { name: 'Café gourmand', description: 'Café & trois mignardises', price: '10€' },
    ],
  },
]
