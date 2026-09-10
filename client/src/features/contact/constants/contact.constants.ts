import type { Theme } from '@/features/theme/constants/theme.constants'

/** Placeholder en attendant l'adresse définitive du lieu. */
export const VENUE_ADDRESS_PLACEHOLDER = 'Adresse à venir, Bordeaux'

export interface OpeningHours {
  label: string
  hours: string
  days: string
  time: string
}

export const OPENING_HOURS: Record<Theme, OpeningHours> = {
  restaurant: {
    label: 'Restaurant',
    hours: 'Lun → Ven 12h - 14h · Ven → Sam 20h - 00h',
    days: 'Lun → Ven',
    time: '12h - 14h',
  },
  club: { label: 'The Jungle', hours: 'Ven → Sam, 00h - 5h', days: 'Ven → Sam', time: '00h - 5h' },
}

export interface VenueSlot {
  /** Nom court de la colonne dans le hero. */
  name: string
  /** Libellé « Jours · Heures » affiché sous le nom. */
  label: string
  /** Phrase complète pour le bloc contact. */
  hours: string
}

/**
 * Créneaux de restauration, un par colonne du hero. Le lieu regroupe trois services
 * dans le même espace : La Bodega (bar & tapas en soirée), Le Restaurant le midi,
 * et Le Restaurant le soir (vendredi-samedi).
 */
export const RESTAURANT_VENUE_SLOTS: {
  bodega: VenueSlot
  restaurantMidi: VenueSlot
  restaurantSoir: VenueSlot
} = {
  bodega: {
    name: 'La Bodega',
    label: 'Mar → Jeu · 17h - 00h',
    hours: 'Mar → Jeu, 17h - 00h',
  },
  restaurantMidi: {
    name: 'Restaurant · Midi',
    label: 'Lun → Ven · 12h - 14h',
    hours: 'Lun → Ven, 12h - 14h',
  },
  restaurantSoir: {
    name: 'Restaurant · Soir',
    label: 'Ven → Sam · 20h - 00h',
    hours: 'Ven → Sam, 20h - 00h',
  },
}
