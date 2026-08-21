import type { Theme } from '@/features/theme/constants/theme.constants'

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
    title: 'L’expérience Bodega',
    intro:
      'Une cuisine fusion pensée pour partager, un cadre soigné jusqu’au moindre détail. Ici, chaque table a son ambiance.',
    badge: 'Cuisine fusion',
    paragraphLead: 'Un repaire chaleureux',
    paragraphLeadRest:
      ', reconnu pour son ambiance feutrée, en plein cœur du centre de Bordeaux — à deux pas du tram, entre le Grand Théâtre et la place Tourny.',
    paragraphSecondary:
      'Mur végétal, velours et laiton, service attentif : La Bodega est pensée pour les dîners entre amis comme pour les grands groupes, anniversaires et repas d’entreprise.',
  },
  club: {
    title: 'L’ambiance The Jungle',
    intro:
      'Décoration soignée, lumières qui claquent et une piste de danse qui ne désemplit jamais. Ici, chaque soir a son intensité.',
    badge: 'Jungle vibes',
    paragraphLead: 'Un club nocturne',
    paragraphLeadRest:
      ', reconnu pour son ambiance électrique, en plein cœur du centre de Bordeaux — à deux pas du tram, entre le Grand Théâtre et la place Tourny.',
    paragraphSecondary:
      'Carrés VIP, service de bouteilles, équipe attentive : The Jungle est pensé pour les soirées entre amis comme pour les grands groupes, anniversaires, EVG et EVJF.',
  },
}
