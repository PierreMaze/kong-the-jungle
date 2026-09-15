import { create } from 'zustand'

export type AccentVariant = 'original' | 'bottle' | 'olive' | 'sage' | 'emerald'

export const ACCENT_VARIANT_ORDER: AccentVariant[] = ['original', 'bottle', 'olive', 'sage', 'emerald']

export const ACCENT_VARIANT_LABEL: Record<AccentVariant, string> = {
  original: 'jaune pâle',
  bottle: 'vert bouteille',
  olive: 'vert olive',
  sage: 'vert sauge',
  emerald: 'vert émeraude',
}

interface AccentPalette {
  accent: string
  bright: string
  glow: string
}

/** Palettes candidates pour remplacer le jaune pâle (--theme-accent-bright) par un vert « verre ». */
export const ACCENT_VARIANT_PALETTE: Record<AccentVariant, AccentPalette> = {
  original: { accent: '#c9a24b', bright: '#e8c874', glow: 'rgba(201, 162, 75, 0.16)' },
  bottle: { accent: '#6c9e73', bright: '#7fae7a', glow: 'rgba(74, 120, 86, 0.18)' },
  olive: { accent: '#8fa768', bright: '#9cb56e', glow: 'rgba(107, 125, 74, 0.18)' },
  sage: { accent: '#93ac9d', bright: '#a8c2ac', glow: 'rgba(122, 145, 130, 0.18)' },
  emerald: { accent: '#4a9975', bright: '#4fae82', glow: 'rgba(47, 107, 79, 0.2)' },
}

export const ACCENT_VARIANT_SWATCH: Record<AccentVariant, string> = Object.fromEntries(
  ACCENT_VARIANT_ORDER.map((variant) => [variant, ACCENT_VARIANT_PALETTE[variant].bright])
) as Record<AccentVariant, string>

interface AccentVariantState {
  variant: AccentVariant
  toggle: () => void
}

export const useAccentVariantStore = create<AccentVariantState>((set) => ({
  variant: 'olive',
  toggle: () =>
    set((state) => {
      const currentIndex = ACCENT_VARIANT_ORDER.indexOf(state.variant)
      const nextVariant = ACCENT_VARIANT_ORDER[(currentIndex + 1) % ACCENT_VARIANT_ORDER.length]
      return { variant: nextVariant }
    }),
}))
