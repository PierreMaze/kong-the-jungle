import { memo } from 'react'
import { Link } from 'react-router'
import type { TeaserContent } from '../constants/teasers.data'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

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
  const accent = theme === 'restaurant' ? 'var(--theme-accent-bright)' : '#e08fef'
  const accentDark = theme === 'restaurant' ? '#050403' : '#030303'

  return (
    <div className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-sm sm:min-h-[26rem] lg:min-h-[30rem]">
      <img src={publicAssetUrl(imageSrc)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
      {/* Même double dégradé que les cartes de la page restaurant : le calque de base reste
          opaque, le second se révèle au survol — les faire varier en sens inverse provoque un flash. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(0deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.68) 45%, rgba(0,0,0,0.40) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.90) 45%, rgba(0,0,0,0.32) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col gap-3 p-6 sm:gap-4 sm:p-8 xl:p-12">
        <p
          className="text-sm font-semibold tracking-[0.28em] uppercase sm:text-base lg:text-lg"
          style={{ color: accent }}
        >
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl text-zinc-100 sm:text-4xl xl:text-5xl">{title}</h2>
        <p className="max-w-[42ch] text-sm text-zinc-300 sm:text-base lg:text-lg">{description}</p>

        {/* Même traitement que les boutons du Hero : CTA plein à l'accent, action secondaire
            translucide, mêmes paliers de taille et d'espacement. */}
        <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={quickActionHref}
            className="inline-block max-w-full rounded-md px-6 py-3 text-center text-xs font-bold tracking-[0.16em] whitespace-normal uppercase transition-opacity hover:opacity-90 sm:text-sm"
            style={{ backgroundColor: accent, color: accentDark }}
          >
            {quickActionLabel}
          </a>
          <Link
            to={pageHref}
            // Les deux cartes portent le même libellé : l'aria-label les distingue hors contexte.
            aria-label={`${pageLabel} — ${title}`}
            // Fond opaque plutôt que `bg-white/10` : translucide, il prenait la teinte de la photo
            // de la carte et ne correspondait plus au bouton neutre du Hero, posé sur un fond noir.
            className="group inline-flex max-w-full items-center gap-2 rounded-md bg-[#17130f] px-6 py-3 text-center text-xs font-bold tracking-[0.16em] whitespace-normal text-white uppercase transition-colors hover:bg-[#2a2521] sm:text-sm"
          >
            {pageLabel}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}

export const TeaserCard = memo(TeaserCardBase)
