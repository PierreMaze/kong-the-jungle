import type { Theme } from '@/features/theme/constants/theme.constants'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

/** Adresse du lieu, sur une ligne — hero, marquees et mentions légales. */
export const VENUE_ADDRESS = '11 Rue des Satellites, 33185 Le Haillan'

/** Mêmes données en deux lignes, pour le bloc « Nous trouver ». */
export const VENUE_ADDRESS_LINES = ['11 Rue des Satellites', '33185 Le Haillan'] as const

/** Requête utilisée pour l'embed Google Maps du bloc contact. */
export const VENUE_MAPS_QUERY = '11+Rue+des+Satellites,+33185+Le+Haillan'

/** Lien Google Maps vers le lieu — ouvre l'app ou le site, contrairement à l'URL d'embed ci-dessus. */
export const VENUE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${VENUE_MAPS_QUERY}`

/** Le compte du lieu peut être renseigné lors du déploiement. */
export const INSTAGRAM_URL =
  import.meta.env.VITE_INSTAGRAM_URL || (IS_BEFORE_BORDELAIS ? undefined : 'https://instagram.com/kongthejungle')

export interface OpeningHours {
  label: string
  hours: string
  days: string
  time: string
}

export const OPENING_HOURS: Record<Theme, OpeningHours> = {
  restaurant: {
    label: 'Restaurant',
    hours: 'Lundi au Vendredi 12h – 14h · Vendredi au Samedi 20h – 00h',
    days: 'Lundi au Vendredi',
    time: '12h – 14h',
  },
  club: {
    label: IS_BEFORE_BORDELAIS ? 'Le Club' : 'Kong',
    hours: 'Vendredi et Samedi, 00h – 5h',
    days: 'Vendredi et Samedi',
    time: '00h – 5h',
  },
}

/** Pictogramme associé au créneau, rendu à la place du libellé dans les cartes. */
export type SlotIcon = 'evening' | 'lunch' | 'dinner'

export interface ServiceSlot {
  /** Ce qu'on vient y faire (« En soirée », « Déjeuner », « Dîner ») — sert de libellé partout. */
  when?: string
  /** Utilisé par les cartes de la page restaurant, qui affichent l'icône plutôt que le mot. */
  icon?: SlotIcon
  /** Libellé « Jours · Heures » affiché sous le nom. */
  label: string
  /** Phrase complète pour le bloc contact. */
  hours: string
}

export interface VenueService {
  /** Nom du concept, tel qu'affiché partout. */
  name: string
  /** Registre du service, en sous-titre. */
  kind: string
  slots: ServiceSlot[]
}

/**
 * Les deux concepts de restauration du lieu. La Bodega (bar & tapas) et Le Restaurant
 * (service à table) partagent l'adresse et la réservation, mais pas les jours :
 * le Restaurant sert le vendredi et le samedi soir, quand la Bodega est fermée.
 */
export const RESTAURANT_SERVICES: {
  bodega: VenueService
  restaurant: VenueService
} = {
  bodega: {
    name: 'La Bodega',
    kind: 'Bar & tapas',
    slots: [
      { when: 'En soirée', icon: 'evening', label: 'Mardi au Jeudi · 17h – 00h', hours: 'Mardi au Jeudi, 17h – 00h' },
    ],
  },
  restaurant: {
    name: 'Le Restaurant',
    kind: 'Service à table',
    slots: [
      {
        when: 'Déjeuner',
        icon: 'lunch',
        label: 'Lundi au Vendredi · 12h – 14h',
        hours: 'Lundi au Vendredi, 12h – 14h',
      },
      {
        when: 'Dîner',
        icon: 'dinner',
        label: 'Vendredi au Samedi · 20h – 00h',
        hours: 'Vendredi au Samedi, 20h – 00h',
      },
    ],
  },
}
