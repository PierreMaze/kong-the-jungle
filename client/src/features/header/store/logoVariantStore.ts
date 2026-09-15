import { create } from 'zustand'

export type LogoVariant = 'gold' | 'white' | 'yellow' | 'purple' | 'wave' | 'waveGreen'

export const LOGO_VARIANT_ORDER: LogoVariant[] = ['gold', 'white', 'yellow', 'purple', 'wave', 'waveGreen']

export const LOGO_VARIANT_SRC: Record<LogoVariant, string> = {
  gold: '/img/logonobg.png',
  white: '/img/logonobgwhite.png',
  yellow: '/img/logonobgwhite.png',
  purple: '/img/logonobgwhite.png',
  wave: '/img/logonobgwhite.png',
  waveGreen: '/img/logonobgwhite.png',
}

/** Variantes teintées via masque CSS (basé sur l'alpha du logo blanc) plutôt qu'une image dédiée. */
export const LOGO_VARIANT_TINT: Partial<Record<LogoVariant, string>> = {
  yellow: '#e8c874',
  purple: '#e08fef',
}

/** Variantes animées : dégradé ondulant blanc / jaune ou vert olive / violet. */
export const LOGO_VARIANT_GRADIENT: Partial<Record<LogoVariant, string>> = {
  wave: 'linear-gradient(120deg, #f5f5f5 0%, #e8c874 33%, #e08fef 66%, #f5f5f5 100%)',
  waveGreen: 'linear-gradient(120deg, #f5f5f5 0%, #9cb56e 33%, #e08fef 66%, #f5f5f5 100%)',
}

export const LOGO_VARIANT_SWATCH: Record<LogoVariant, string> = {
  gold: '#c9a24b',
  white: '#f5f5f5',
  yellow: '#e8c874',
  purple: '#e08fef',
  wave: '#e8c874',
  waveGreen: '#9cb56e',
}

export const LOGO_VARIANT_LABEL: Record<LogoVariant, string> = {
  gold: 'doré',
  white: 'blanc',
  yellow: 'jaune',
  purple: 'violet',
  wave: 'ondulant',
  waveGreen: 'ondulant vert',
}

interface LogoVariantState {
  variant: LogoVariant
  toggle: () => void
}

export const useLogoVariantStore = create<LogoVariantState>((set) => ({
  variant: 'gold',
  toggle: () =>
    set((state) => {
      const currentIndex = LOGO_VARIANT_ORDER.indexOf(state.variant)
      const nextVariant = LOGO_VARIANT_ORDER[(currentIndex + 1) % LOGO_VARIANT_ORDER.length]
      return { variant: nextVariant }
    }),
}))
