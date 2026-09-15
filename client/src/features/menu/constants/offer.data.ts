import type { MenuCategoryData } from '@/constants/menuCategory.types'
import { BODEGA_MENU, RESTAURANT_MENU } from './menu.data'
import { RESTAURANT_SERVICES } from '@/features/contact/constants/contact.constants'

export type OfferId = 'bodega' | 'restaurant'

export interface OfferContent {
  id: OfferId
  /** Ancre utilisée par les liens du Hero. */
  anchor: string
  eyebrow: string
  title: string
  /** Nom court affiché en sous-titre dans la section carte et réutilisé dans le bouton de dépliage. */
  shortName: string
  /** Plages horaires du service — une pastille par créneau. */
  hoursLabels: string[]
  lede: string
  ctaLabel: string
  menu: MenuCategoryData[]
  /** Texte alternatif de l'image de présentation. */
  imageAlt: string
  imageSrc: string
  /** Sur desktop, place l'image avant le texte (effet miroir entre les deux offres). */
  mediaFirst: boolean
}

export const OFFERS: Record<OfferId, OfferContent> = {
  bodega: {
    id: 'bodega',
    anchor: 'la-bodega',
    eyebrow: 'Bar & tapas — en soirée',
    title: 'La Bodega',
    shortName: 'Bodega',
    hoursLabels: RESTAURANT_SERVICES.bodega.slots.map((slot) => slot.label),
    lede: 'Un verre, une planche, des basses discrètes. On s’installe au comptoir ou sur les banquettes, sans réservation, pour faire glisser la soirée jusque tard.',
    ctaLabel: 'Réserver à la Bodega',
    menu: BODEGA_MENU,
    imageAlt: 'Le comptoir de La Bodega, laiton et lumières tamisées',
    imageSrc: '/img/bodega-salle-1.jpeg',
    mediaFirst: false,
  },
  restaurant: {
    id: 'restaurant',
    anchor: 'le-restaurant',
    eyebrow: 'Service à table',
    title: 'Le Restaurant',
    shortName: 'Restaurant',
    hoursLabels: RESTAURANT_SERVICES.restaurant.slots.map((slot) => slot.label),
    lede:
      'Une cuisine traditionnelle pensée pour un vrai repas, sous le mur végétal. Réservation conseillée, surtout le week-end.',
    ctaLabel: 'Réserver une table',
    menu: RESTAURANT_MENU,
    imageAlt: 'Une table dressée du Restaurant, devant le mur végétal',
    imageSrc: '/img/bodega-salle-1.jpeg',
    mediaFirst: true,
  },
}

/** Texte du séparateur entre les deux offres. */
export const OFFER_SEPARATOR = {
  title: 'Changement de rythme',
  subtitle: 'Cuisine traditionnelle',
}
