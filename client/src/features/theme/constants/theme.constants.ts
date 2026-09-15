export type Theme = 'restaurant' | 'club'

interface ThemeHourRange {
  startHour: number
  endHour: number
}

/** Plage horaire pendant laquelle le Club est actif par défaut (00h–5h). En dehors, le Restaurant est actif. */
export const CLUB_HOUR_RANGE: ThemeHourRange = {
  startHour: 0,
  endHour: 5,
}

export interface ThemeHeroContent {
  eyebrow: string
  /** Titre affiché de la tablette jusqu'au desktop standard (breakpoints sm → xl). */
  title: string
  /** Titre complet, réservé aux très grands écrans (2xl / Desktop 2K) où la place ne manque pas. */
  titleFull: string
  /** Titre affiché en mobile. Un `\n` force une césure en deux lignes sur les écrans étroits. */
  titleMobile: string
  subtitle: string
  ctaLabel: string
}

export const THEME_HERO_CONTENT: Record<Theme, ThemeHeroContent> = {
  restaurant: {
    eyebrow: 'The Jungle — avant minuit',
    title: 'Restauration',
    titleFull: 'Restauration',
    titleMobile: 'Restau\nration',
    subtitle:
      'Sous le mur végétal, la jungle se met à table dès le déjeuner. Tapas au comptoir, cuisine traditionnelle en salle et planches à partager jusque tard — deux concepts, un seul décor.',
    ctaLabel: 'Réserver',
  },
  club: {
    eyebrow: 'Kong — après minuit',
    title: 'Le Club',
    titleFull: 'Le Club',
    titleMobile: 'Le Club',
    subtitle:
      'Sous la canopée néon, les basses prennent le relais dès minuit. DJ résidents, carrés VIP et cocktails signature jusqu’au bout de la nuit — le Kong ne dort jamais.',
    ctaLabel: 'Réserver un carré',
  },
}

/** Photo de fond du hero par thème, servie depuis client/public/img. */
export const THEME_HERO_IMAGE: Record<Theme, string> = {
  restaurant: '/img/bodega-salle-1.jpeg',
  club: '/img/canape-suspendu-1.jpeg',
}
