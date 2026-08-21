import type { Theme } from '@/features/theme/constants/theme.constants'

/** URL de réservation TheFork — placeholder en attendant la création du compte établissement. */
export const THEFORK_URL_PLACEHOLDER = 'https://www.thefork.fr/'

/** Placeholder en attendant l'adresse définitive du lieu. */
export const VENUE_ADDRESS_PLACEHOLDER = 'Adresse à venir, Bordeaux'

export interface OpeningHours {
  label: string
  hours: string
  days: string
  time: string
}

export const OPENING_HOURS: Record<Theme, OpeningHours> = {
  restaurant: { label: 'Restaurant', hours: 'Tous les soirs, 19h – minuit', days: 'Tous les soirs', time: '19h — minuit' },
  club: { label: 'The Jungle', hours: 'Jeu – Sam, minuit – 5h', days: 'Jeu / Sam', time: 'Minuit — 5h' },
}
