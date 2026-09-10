import { memo } from 'react'
import { OFFER_SEPARATOR } from '../constants/offer.data'

/** Bande de transition entre La Bodega et Le Restaurant — marque le changement de registre. */
function OfferSeparatorBase() {
  return (
    <div
      className="page-gutter w-full border-y border-white/10 py-10 text-center sm:py-14"
      style={{
        backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 14px, transparent 14px 28px)',
      }}
    >
      <p className="font-display text-2xl tracking-[0.06em] text-zinc-100 uppercase sm:text-3xl">
        {OFFER_SEPARATOR.title}
      </p>
      <p className="mt-2 text-[11px] tracking-[0.14em] text-zinc-500 uppercase sm:text-xs">
        {OFFER_SEPARATOR.subtitle}
      </p>
    </div>
  )
}

export const OfferSeparator = memo(OfferSeparatorBase)
