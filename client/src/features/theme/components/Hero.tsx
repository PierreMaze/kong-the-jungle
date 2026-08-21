import { THEME_HERO_CONTENT, THEME_HERO_IMAGE, type Theme } from '../constants/theme.constants'
import { OPENING_HOURS, THEFORK_URL_PLACEHOLDER, VENUE_ADDRESS_PLACEHOLDER } from '@/features/contact/constants/contact.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'

interface HeroProps {
  theme: Theme
}

export function Hero({ theme }: HeroProps) {
  const content = THEME_HERO_CONTENT[theme]
  const imageSrc = THEME_HERO_IMAGE[theme]
  const openingHours = OPENING_HOURS[theme]

  const isRestaurant = theme === 'restaurant'
  const ctaHref = isRestaurant ? THEFORK_URL_PLACEHOLDER : `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`

  return (
    <header className="relative flex min-h-[100svh] w-full items-end overflow-hidden">
      {/* Fixe sur toutes les tailles d'écran pour un effet parallax au scroll (image toujours visible, ne défile jamais).
          L'assombrissement passe entièrement par les calques dédiés ci-dessous, pas par l'opacité de l'image. */}
      <img
        key={imageSrc}
        src={imageSrc}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="fixed inset-0 -z-10 h-[100svh] w-full object-cover"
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

      <div className="page-gutter relative z-10 flex w-full flex-col gap-4 pt-24 pb-14 sm:gap-5 sm:pb-16 lg:gap-6 lg:pb-20 2xl:pb-28">
        <p
          className="text-xs font-semibold tracking-[0.3em] uppercase sm:text-lg lg:text-xl 2xl:text-2xl"
          style={{ color: 'var(--theme-accent-bright)' }}
        >
          {content.eyebrow}
        </p>
        <h1 className="font-display max-w-[22ch] text-6xl leading-[0.95] text-balance text-zinc-100 uppercase sm:text-8xl md:text-9xl lg:text-[10rem] 2xl:text-[13rem]">
          <span className="sm:hidden">{content.titleMobile}</span>
          <span className="hidden sm:inline">{content.title}</span>
        </h1>
        <p className="max-w-[36ch] text-sm text-zinc-300 sm:text-base lg:max-w-[46ch] lg:text-lg 2xl:max-w-[54ch] 2xl:text-xl">
          {content.subtitle}
        </p>

        <div className="mt-2 flex flex-col items-start gap-6 border-t border-white/10 pt-6 lg:w-1/2 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-x-10 gap-y-5">
            <div>
              <p className="font-display text-lg text-zinc-100 sm:text-xl lg:text-2xl">{openingHours.days}</p>
              <p className="mt-1 text-[10px] tracking-[0.14em] text-zinc-400 uppercase sm:text-[11px]">
                {isRestaurant ? 'Réservation conseillée' : 'Ouvert dès minuit'}
              </p>
            </div>
            <div>
              <p className="font-display text-lg text-zinc-100 sm:text-xl lg:text-2xl">{openingHours.time}</p>
              <p className="mt-1 text-[10px] tracking-[0.14em] text-zinc-400 uppercase sm:text-[11px]">
                {isRestaurant ? "Horaires d'ouverture" : '15€ avec conso.'}
              </p>
            </div>
            <div>
              <p className="font-display text-lg text-zinc-100 sm:text-xl lg:text-2xl">Bordeaux</p>
              <p className="mt-1 text-[10px] tracking-[0.14em] text-zinc-400 uppercase sm:text-[11px]">
                {VENUE_ADDRESS_PLACEHOLDER}
              </p>
            </div>
          </div>

          <a
            href={ctaHref}
            className="inline-block shrink-0 rounded-md px-6 py-3 text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:px-7 sm:py-3.5 sm:text-sm lg:px-9 lg:py-4 lg:text-base"
            style={{ backgroundColor: 'var(--theme-accent-bright)' }}
          >
            {content.ctaLabel}
          </a>
        </div>
      </div>
    </header>
  )
}
