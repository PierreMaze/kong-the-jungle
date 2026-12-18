import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import type { Theme } from '@/features/theme/constants/theme.constants'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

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
  eyebrow: 'Avant minuit',
  title: IS_BEFORE_BORDELAIS ? 'Restauration' : 'The Jungle — Restauration',
  description: 'Un verre et des tapas au comptoir, ou une vraie table sous le mur végétal.',
  imageSrc: '/img/bodega-salle-1.jpeg',
  pageHref: '/restauration',
  pageLabel: 'Plus de détails',
  quickActionHref: `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`,
  quickActionLabel: 'Réserver une table',
}

export const CLUB_TEASER: TeaserContent = {
  theme: 'club',
  eyebrow: 'Après minuit',
  title: IS_BEFORE_BORDELAIS ? 'Le Club' : 'Kong — Le Club',
  description: 'Néons, DJ, canapé suspendu sous les fleurs — le club prend vie la nuit.',
  imageSrc: '/img/canape-suspendu-1.jpeg',
  pageHref: '/club',
  pageLabel: 'Plus de détails',
  quickActionHref: `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`,
  quickActionLabel: 'Réserver un carré',
}
