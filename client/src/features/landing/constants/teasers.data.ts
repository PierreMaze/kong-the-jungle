import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import type { Theme } from '@/features/theme/constants/theme.constants'

export interface TeaserContent {
  theme: Theme
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  pageHref: string
  pageLabel: string
  quickActionHref: string
  quickActionLabel: string
}

export const RESTAURANT_TEASER: TeaserContent = {
  theme: 'restaurant',
  eyebrow: 'Dès midi',
  title: 'La Bodega & Le Restaurant',
  description: 'Tapas au bar dès 17h, vraie table le midi et le week-end.',
  imageSrc: '/img/bodega-salle-1.jpeg',
  pageHref: '/restaurant',
  pageLabel: 'Découvrir le restaurant',
  quickActionHref: `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`,
  quickActionLabel: 'Réserver une table',
}

export const CLUB_TEASER: TeaserContent = {
  theme: 'club',
  eyebrow: 'Dès minuit',
  title: 'The Jungle',
  description: 'Néons, DJ, canapé suspendu sous les fleurs — la jungle se réveille la nuit.',
  imageSrc: '/img/canape-suspendu-1.jpeg',
  pageHref: '/club',
  pageLabel: 'Découvrir le club',
  quickActionHref: `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`,
  quickActionLabel: 'Réserver un carré',
}
