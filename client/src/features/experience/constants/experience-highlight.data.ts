import type { Theme } from '@/features/theme/constants/theme.constants'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

export interface ExperienceHighlightContent {
  title: string
  intro: string
  badge: string
  paragraphLead: string
  paragraphLeadRest: string
  paragraphSecondary: string
}

export const EXPERIENCE_HIGHLIGHT_CONTENT: Record<Theme, ExperienceHighlightContent> = {
  restaurant: {
    title: IS_BEFORE_BORDELAIS ? 'L’expérience de la restauration' : 'L’expérience de la jungle',
    intro:
      'Une cuisine traditionnelle pensée pour partager, un cadre soigné jusqu’au moindre détail. Ici, chaque table a son ambiance.',
    badge: 'Cuisine traditionnelle',
    paragraphLead: 'Un repaire chaleureux',
    paragraphLeadRest:
      ', reconnu pour son ambiance feutrée, au Haillan, aux portes de Bordeaux — facile d’accès en voiture, avec de quoi se garer sans tourner.',
    paragraphSecondary:
      'Mur végétal, velours et laiton, service attentif : La Bodega est pensée pour les dîners entre amis comme pour les grands groupes, anniversaires et repas d’entreprise.',
  },
  club: {
    title: IS_BEFORE_BORDELAIS ? 'L’ambiance du club' : 'L’ambiance Kong',
    intro:
      'Décoration soignée, lumières qui claquent et une piste de danse qui ne désemplit jamais. Ici, chaque soir a son intensité.',
    badge: IS_BEFORE_BORDELAIS ? 'Soirées club' : 'Kong vibes',
    paragraphLead: 'Un club nocturne',
    paragraphLeadRest:
      ', reconnu pour son ambiance électrique, au Haillan, aux portes de Bordeaux — facile d’accès en voiture, avec de quoi se garer sans tourner.',
    paragraphSecondary: IS_BEFORE_BORDELAIS
      ? 'Carrés VIP, service de bouteilles et équipe attentive pour les soirées entre amis, les grands groupes, anniversaires, EVG et EVJF.'
      : 'Carrés VIP, service de bouteilles, équipe attentive : Kong est pensé pour les soirées entre amis comme pour les grands groupes, anniversaires, EVG et EVJF.',
  },
}
