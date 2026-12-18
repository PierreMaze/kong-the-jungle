import { INSTAGRAM_URL, VENUE_ADDRESS_LINES, VENUE_MAPS_URL } from '@/features/contact/constants/contact.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'
import type { FaqItem } from '@/features/landing/constants/faq.data'
import {
  CLUB_OPENING_SLOTS,
  DEFAULT_OG_IMAGE,
  PRICE_RANGE,
  RESTAURANT_OPENING_SLOTS,
  SERVES_CUISINE,
  SITE_ALTERNATE_NAMES,
  SITE_NAME,
  SITE_URL,
  type OpeningSlot,
} from '../constants/seo.constants'

/** Données structurées schema.org, sérialisées en JSON-LD. */
export type JsonLd = Record<string, unknown>

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`

const WEBSITE_ID = absoluteUrl('/#website')
const RESTAURANT_ID = absoluteUrl('/#restaurant')
const CLUB_ID = absoluteUrl('/#club')

const [streetAddress, postalLine] = VENUE_ADDRESS_LINES
const [postalCode, ...cityWords] = postalLine.split(' ')

const POSTAL_ADDRESS: JsonLd = {
  '@type': 'PostalAddress',
  streetAddress,
  postalCode,
  addressLocality: cityWords.join(' '),
  addressRegion: 'Nouvelle-Aquitaine',
  addressCountry: 'FR',
}

/** Propriétés communes aux deux établissements : même adresse, même téléphone, mêmes réseaux. */
const VENUE_BASE: JsonLd = {
  address: POSTAL_ADDRESS,
  // TODO : ajouter `geo` (latitude/longitude exactes) une fois la fiche Google Business créée.
  hasMap: VENUE_MAPS_URL,
  telephone: VIP_PHONE_NUMBER_PLACEHOLDER,
  image: absoluteUrl(DEFAULT_OG_IMAGE),
  priceRange: PRICE_RANGE,
  // TODO : ajouter la fiche Google, TheFork, TripAdvisor… dès qu'elles existent.
  ...(INSTAGRAM_URL ? { sameAs: [INSTAGRAM_URL] } : {}),
}

const toOpeningHours = (slots: OpeningSlot[]) =>
  slots.map(({ days, opens, closes }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: days,
    opens,
    closes,
  }))

export function buildWebSiteJsonLd(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    inLanguage: 'fr-FR',
  }
}

export function buildRestaurantJsonLd(): JsonLd {
  return {
    '@type': 'Restaurant',
    '@id': RESTAURANT_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    description:
      'Restaurant et bar à tapas au Haillan, aux portes de Bordeaux : La Bodega (bar & tapas en soirée) et Le Restaurant (cuisine traditionnelle, service à table), sous un mur végétal.',
    url: absoluteUrl('/restauration'),
    hasMenu: absoluteUrl('/restauration'),
    servesCuisine: SERVES_CUISINE,
    acceptsReservations: true,
    openingHoursSpecification: toOpeningHours(RESTAURANT_OPENING_SLOTS),
    ...VENUE_BASE,
  }
}

export function buildNightClubJsonLd(): JsonLd {
  return {
    '@type': 'NightClub',
    '@id': CLUB_ID,
    name: `${IS_BEFORE_BORDELAIS ? 'Le Club' : 'Kong'} — ${SITE_NAME}`,
    alternateName: [...(IS_BEFORE_BORDELAIS ? ['Le Club'] : ['Kong', 'Kong club']), ...SITE_ALTERNATE_NAMES],
    description: IS_BEFORE_BORDELAIS
      ? `Le club de ${SITE_NAME} au Haillan, près de Bordeaux : soirées le vendredi et le samedi de minuit à 5h, carrés VIP sur réservation.`
      : `Kong, le club de ${SITE_NAME} au Haillan, près de Bordeaux : soirées le vendredi et le samedi de minuit à 5h, carrés VIP sur réservation.`,
    url: absoluteUrl('/club'),
    openingHoursSpecification: toOpeningHours(CLUB_OPENING_SLOTS),
    ...VENUE_BASE,
  }
}

export function buildFaqPageJsonLd(items: FaqItem[]): JsonLd {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

/** Regroupe plusieurs entités dans un seul bloc JSON-LD, reliées entre elles par leur `@id`. */
export function toJsonLdGraph(...nodes: JsonLd[]): JsonLd {
  return { '@context': 'https://schema.org', '@graph': nodes }
}
