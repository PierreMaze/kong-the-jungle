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
  /** Titre court affiché en mobile uniquement, quand le titre complet casse mal sur une largeur étroite. */
  titleMobile: string
  subtitle: string
  ctaLabel: string
}

export const THEME_HERO_CONTENT: Record<Theme, ThemeHeroContent> = {
  restaurant: {
    eyebrow: 'La Bodega — Avant minuit',
    title: 'Le Restau.',
    titleFull: 'Le Restaurant',
    titleMobile: 'Le Restau.',
    subtitle:
      'Une cuisine fusion pensée pour partager, servie sous un mur végétal éclairé à l’or. Ici, chaque table est un repaire — le velours, le laiton et les basses discrètes préparent déjà la nuit.',
    ctaLabel: 'Réserver une table',
  },
  club: {
    eyebrow: 'The Jungle - Après minuit',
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
