import { IS_BEFORE_BORDELAIS, SITE_BRAND } from '@/constants/siteBrand'

/** Domaine de production — sert aux URLs absolues (canonical, Open Graph, JSON-LD). */
const currentSiteUrl = typeof window === 'undefined' ? '' : `${window.location.origin}${import.meta.env.BASE_URL}`
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || (IS_BEFORE_BORDELAIS ? currentSiteUrl : 'https://kongxthejungle.fr')
).replace(/\/$/, '')

/** Graphie officielle du nom, identique à celle affichée sur le site (header, footer, à propos). */
export const SITE_NAME = SITE_BRAND.name

/** Variantes que les gens tapent réellement (le « × » n'existe pas sur un clavier). */
export const SITE_ALTERNATE_NAMES = SITE_BRAND.alternateNames

/**
 * Image de partage (WhatsApp, Instagram, Facebook…) et image du lieu dans le JSON-LD.
 * TODO : remplacer par une vraie photo du lieu au format 1200×630 dès qu'elle est disponible.
 */
export const DEFAULT_OG_IMAGE = SITE_BRAND.socialImage

export type SeoRoute = '/' | '/restauration' | '/club' | '/mentions-legales' | '/confidentialite'

export interface PageSeo {
  /** Contenu du <title> — idéalement moins de 60 caractères. */
  title: string
  /** Meta description — idéalement 140 à 160 caractères, avec le lieu et l'offre. */
  description: string
}

export const PAGE_SEO: Record<SeoRoute, PageSeo> = {
  '/': {
    title: `${SITE_NAME} — Restaurant & club au Haillan, Bordeaux`,
    description: IS_BEFORE_BORDELAIS
      ? `Restaurant, bar à tapas et club au Haillan, aux portes de Bordeaux. Cuisine traditionnelle, tapas en soirée et nuits en club le week-end chez ${SITE_NAME}.`
      : `Restaurant, bar à tapas et club au Haillan, aux portes de Bordeaux. Cuisine traditionnelle, tapas en soirée et nuits au Kong le week-end chez ${SITE_NAME}.`,
  },
  '/restauration': {
    title: `Restaurant & bar à tapas au Haillan — ${SITE_NAME}`,
    description:
      'La Bodega, bar à tapas du mardi au jeudi soir, et Le Restaurant, cuisine traditionnelle le midi en semaine et le week-end soir. Au Haillan, près de Bordeaux.',
  },
  '/club': {
    title: IS_BEFORE_BORDELAIS
      ? `Le Club — Soirées & carrés VIP au Haillan, Bordeaux`
      : 'Kong, le club — Soirées & carrés VIP au Haillan, Bordeaux',
    description: IS_BEFORE_BORDELAIS
      ? `Le club de ${SITE_NAME} au Haillan : soirées le vendredi et le samedi de minuit à 5h, cocktails et carrés VIP sur réservation, près de Bordeaux.`
      : `Kong, le club de ${SITE_NAME} au Haillan : soirées le vendredi et le samedi de minuit à 5h, cocktails et carrés VIP sur réservation, près de Bordeaux.`,
  },
  '/mentions-legales': {
    title: `Mentions légales — ${SITE_NAME}`,
    description: `Mentions légales du site ${SITE_NAME} : éditeur, directeur de la publication et hébergement.`,
  },
  '/confidentialite': {
    title: `Politique de confidentialité — ${SITE_NAME}`,
    description: `Comment ${SITE_NAME} collecte, utilise et protège vos données personnelles.`,
  },
}

/** Fourchette de prix affichée par Google (plats de 7 à 22 €). */
export const PRICE_RANGE = '€€'

export const SERVES_CUISINE = ['Tapas', 'Cuisine traditionnelle', 'Cuisine française']

/**
 * Horaires au format schema.org. Les libellés affichés vivent dans `contact.constants.ts` :
 * toute modification d'horaire doit être reportée aux deux endroits.
 * Une fermeture à minuit est notée « 23:59 », comme le recommande Google.
 */
export interface OpeningSlot {
  days: ('Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday')[]
  opens: string
  closes: string
}

export const RESTAURANT_OPENING_SLOTS: OpeningSlot[] = [
  // Le Restaurant — déjeuner
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '12:00', closes: '14:00' },
  // La Bodega — soirée
  { days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '17:00', closes: '23:59' },
  // Le Restaurant — dîner
  { days: ['Friday', 'Saturday'], opens: '20:00', closes: '23:59' },
]

/**
 * « Vendredi et Samedi, 00h – 5h » s'entend comme les nuits de vendredi et de samedi :
 * côté calendrier, l'ouverture tombe donc le samedi et le dimanche à minuit.
 */
export const CLUB_OPENING_SLOTS: OpeningSlot[] = [{ days: ['Saturday', 'Sunday'], opens: '00:00', closes: '05:00' }]
