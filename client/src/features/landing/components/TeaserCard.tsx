import { memo } from 'react'
import { Link } from 'react-router'
import type { TeaserContent } from '../constants/teasers.data'

function TeaserCardBase({
  theme,
  eyebrow,
  title,
  description,
  imageSrc,
  pageHref,
  pageLabel,
  quickActionHref,
  quickActionLabel,
}: TeaserContent) {
  const accent = theme === 'restaurant' ? '#e8c874' : '#e08fef'
  const accentDark = theme === 'restaurant' ? '#050403' : '#030303'

  return (
    <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden sm:min-h-[480px] lg:min-h-[560px]">
      <img src={imageSrc} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 flex flex-col gap-3 p-6 sm:gap-4 sm:p-10 lg:p-12">
        <p
          className="text-sm font-semibold tracking-[0.28em] uppercase sm:text-base lg:text-lg"
          style={{ color: accent }}
        >
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl text-zinc-100 sm:text-4xl lg:text-5xl">{title}</h2>
        <p className="max-w-[42ch] text-sm text-zinc-300 sm:text-base lg:text-lg">{description}</p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Link
            to={pageHref}
            className="inline-block rounded-md bg-white/10 px-6 py-3 text-center text-[11px] font-semibold tracking-[0.16em] text-zinc-100 uppercase backdrop-blur-sm transition-colors hover:bg-white/15 sm:px-7 sm:text-xs"
          >
            {pageLabel}
          </Link>
          <a
            href={quickActionHref}
            className="inline-block rounded-md px-6 py-3 text-center text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors sm:px-7 sm:text-xs"
            style={{ backgroundColor: accent, color: accentDark }}
          >
            {quickActionLabel}
          </a>
        </div>
      </div>
    </div>
  )
}

export const TeaserCard = memo(TeaserCardBase)
