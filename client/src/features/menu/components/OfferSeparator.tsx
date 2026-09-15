import { memo } from 'react'
import { OFFER_SEPARATOR } from '../constants/offer.data'

/**
 * Bande de transition entre La Bodega et Le Restaurant — marque le changement de registre.
 * Fond opaque : sans lui, la photo fixe d'AmbientBackground transparaissait sous le texte.
 */
function OfferSeparatorBase() {
  return (
    <div
      className="page-gutter w-full py-14 text-center sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--section-tone-2)' }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className="h-px w-10 shrink-0"
          style={{ backgroundColor: 'var(--theme-accent)' }}
        />
        <p className="text-[11px] font-semibold tracking-[0.24em] uppercase sm:text-xs" style={{ color: 'var(--theme-accent)' }}>
          {OFFER_SEPARATOR.subtitle}
        </p>
        <p className="font-display text-3xl tracking-[0.04em] text-zinc-100 uppercase sm:text-4xl lg:text-5xl">
          {OFFER_SEPARATOR.title}
        </p>
      </div>
    </div>
  )
}

export const OfferSeparator = memo(OfferSeparatorBase)
