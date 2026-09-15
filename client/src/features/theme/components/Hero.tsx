import { THEME_HERO_CONTENT, THEME_HERO_IMAGE, type Theme } from '../constants/theme.constants'
import { OPENING_HOURS, VENUE_ADDRESS } from '@/features/contact/constants/contact.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'

interface HeroProps {
  theme: Theme
}

export function Hero({ theme }: HeroProps) {
  const content = THEME_HERO_CONTENT[theme]
  const imageSrc = THEME_HERO_IMAGE[theme]
  const openingHours = OPENING_HOURS[theme]

  const isRestaurant = theme === 'restaurant'
  const ctaHref = `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`

  return (
    <header className="hero-shell relative -mt-[var(--site-header-h)] flex min-h-[100svh] w-full items-end overflow-hidden">
      {/* Fixe sur toutes les tailles d'écran pour un effet parallax au scroll (image toujours visible, ne défile jamais).
          L'assombrissement passe entièrement par les calques dédiés ci-dessous, pas par l'opacité de l'image. */}
      <img
        key={imageSrc}
        src={imageSrc}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="fixed-layer -z-10 h-[100svh] object-cover"
      />

      {/* Overlay propre au Hero (pas fixed) — scrolle avec lui, ne déborde jamais sur les sections suivantes.
          Dégradé haut en bas : haut adouci (quasi transparent) → bas assombri pour la lisibilité du texte. */}
      <div
        className="absolute inset-0 -z-[5]"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Dégradé bas — assombrit la zone du texte, aligné bas-gauche façon éditoriale */}
      <div
        className="absolute inset-0 -z-[4]"
        style={{
          background: 'linear-gradient(0deg, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.65) 40%, transparent 75%)',
        }}
      />

      <div className="hero-content page-gutter relative z-10 flex w-full flex-col gap-4 pt-20 pb-12 sm:gap-5 sm:pb-14 lg:gap-6 lg:pt-24 lg:pb-16 2xl:pb-28">
        <p className="text-xs font-bold tracking-[0.3em] text-white uppercase sm:text-lg lg:text-xl 2xl:text-2xl">
          {content.eyebrow}
        </p>
        <h1 className="hero-title font-display max-w-[22ch] text-[min(4.5rem,16vw)] leading-[0.95] text-balance uppercase sm:text-[min(4.5rem,8.5vw)] sm:whitespace-nowrap md:text-[min(6rem,8.5vw)] lg:text-[min(6.5rem,8.5vw)] xl:text-[min(8.5rem,8.5vw)] 2xl:text-[min(13rem,8vw)]">
          {/* En mobile, le mot est coupé en deux lignes via un saut de ligne dédié, tout en restant
              un seul mot dans le flux texte — un lecteur d'écran lit « Restauration », pas deux fragments. */}
          <span className="sm:hidden">
            {content.titleMobile.split('\n').map((line, i) => (
              <span key={line} className={i > 0 ? 'block' : undefined}>
                {line}
              </span>
            ))}
          </span>
          <span className="hidden sm:inline 2xl:hidden">{content.title}</span>
          <span className="hidden 2xl:inline">{content.titleFull}</span>
        </h1>
        <p className="hero-subtitle max-w-[36ch] text-sm text-zinc-300 sm:text-base lg:max-w-[46ch] lg:text-base xl:text-lg 2xl:max-w-[54ch] 2xl:text-xl">
          {content.subtitle}
        </p>

        {/* Restaurant : adresse puis boutons en dessous, en colonne à toutes les tailles.
            Club : les trois colonnes d'infos et le CTA tiennent sur une même ligne dès lg. */}
        <div
          className={
            isRestaurant
              ? 'mt-1 flex flex-col items-start gap-5 pt-5 lg:mt-2 lg:gap-6 lg:pt-6'
              : 'mt-1 flex flex-col items-start gap-5 pt-5 lg:mt-2 lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-10 lg:gap-y-6 lg:pt-6 2xl:w-1/2 2xl:justify-between'
          }
        >
          {isRestaurant && (
            <div>
              <p className="font-display text-lg whitespace-nowrap text-zinc-100 sm:text-xl lg:text-xl 2xl:text-2xl">
                Le Haillan
              </p>
              <p className="mt-1 text-[10px] tracking-[0.14em] text-zinc-300 uppercase sm:text-[11px]">
                {VENUE_ADDRESS}
              </p>
            </div>
          )}

          {!isRestaurant && (
            <div className="flex flex-wrap gap-x-8 gap-y-5 sm:gap-x-10 xl:flex-nowrap">
              <div>
                <p className="font-display text-lg whitespace-nowrap text-zinc-100 sm:text-xl lg:text-xl 2xl:text-2xl">
                  {openingHours.days}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.14em] whitespace-nowrap text-zinc-300 uppercase sm:text-[11px]">
                  Ouvert dès minuit
                </p>
              </div>
              <div>
                <p className="font-display text-lg whitespace-nowrap text-zinc-100 sm:text-xl lg:text-xl 2xl:text-2xl">
                  {openingHours.time}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.14em] whitespace-nowrap text-zinc-300 uppercase sm:text-[11px]">
                  15€ avec conso.
                </p>
              </div>
              <div>
                <p className="font-display text-lg whitespace-nowrap text-zinc-100 sm:text-xl lg:text-xl 2xl:text-2xl">
                  Le Haillan
                </p>
                <p className="mt-1 text-[10px] tracking-[0.14em] whitespace-nowrap text-zinc-300 uppercase sm:text-[11px]">
                  {VENUE_ADDRESS}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={ctaHref}
              className="inline-block shrink-0 rounded-md px-6 py-3 text-xs font-bold tracking-[0.16em] whitespace-nowrap text-black uppercase transition-opacity hover:opacity-90 sm:text-sm"
              style={{ backgroundColor: 'var(--theme-accent-bright)' }}
            >
              {content.ctaLabel}
            </a>

            <a
              href={isRestaurant ? '#decouvrir' : '#experience'}
              className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-white/10 px-6 py-3 text-xs font-bold tracking-[0.16em] whitespace-nowrap text-white uppercase transition-colors hover:bg-white/20 sm:text-sm"
            >
              Découvrir
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
