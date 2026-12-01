import { memo } from 'react'
import type { IconType } from 'react-icons'
import { MdNightlight, MdWbSunny, MdWatchLater } from 'react-icons/md'
import { RESTAURANT_SERVICES, type ServiceSlot, type SlotIcon } from '@/features/contact/constants/contact.constants'
import { DayRange } from '@/features/contact/components/DayRange'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

const SLOT_ICONS: Record<SlotIcon, IconType> = {
  evening: MdWatchLater,
  lunch: MdWbSunny,
  dinner: MdNightlight,
}

interface Door {
  verb: string
  serviceName: string
  /** Libellé du bouton — écrit en entier, la préposition variant d'un service à l'autre. */
  ctaLabel: string
  lede: string
  slots: ServiceSlot[]
  anchor: string
  imageSrc: string
  imageAlt: string
}

const DOORS: Door[] = [
  {
    verb: 'Bar & tapas',
    serviceName: RESTAURANT_SERVICES.bodega.name,
    ctaLabel: 'Carte de la Bodega',
    lede: 'Un verre, une planche. Sans réservation.',
    slots: RESTAURANT_SERVICES.bodega.slots,
    anchor: '#la-bodega',
    imageSrc: '/img/bodega-salle-2.jpeg',
    imageAlt: 'Le comptoir de La Bodega, éclairage tamisé et feuillage suspendu',
  },
  {
    verb: 'Service à table',
    serviceName: RESTAURANT_SERVICES.restaurant.name,
    ctaLabel: 'Carte du Restaurant',
    lede: 'Cuisine traditionnelle. Réservation conseillée.',
    slots: RESTAURANT_SERVICES.restaurant.slots,
    anchor: '#le-restaurant',
    imageSrc: '/img/bodega-salle-1.jpeg',
    imageAlt: 'Une table dressée du Restaurant, devant le mur végétal',
  },
]

/**
 * Deux portes d'entrée « Boire / Manger ». Trie par envie plutôt que par lieu ou par horaire —
 * les deux concepts ne se comparent plus sur le même axe, ce qui levait la confusion Bodega/Restaurant.
 */
function ServiceDoorsBase() {
  return (
    <section
      id="decouvrir"
      className="page-gutter relative isolate grid w-full scroll-mt-[var(--site-header-h)] grid-cols-1 gap-5 py-10 sm:gap-6 lg:grid-cols-2 lg:gap-8 lg:py-14"
      style={{ backgroundColor: 'var(--section-tone-1)' }}
    >
      {DOORS.map((door) => (
        <div
          key={door.verb}
          className="group relative flex min-h-[22rem] flex-col justify-end gap-2 overflow-hidden rounded-sm p-6 sm:min-h-[26rem] sm:p-8 lg:min-h-[30rem] xl:p-12"
        >
          <img
            src={publicAssetUrl(door.imageSrc)}
            alt={door.imageAlt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(0deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.68) 45%, rgba(0,0,0,0.40) 100%)',
            }}
          />
          {/* Calque additionnel révélé au survol. Le calque de base reste opaque en dessous :
              faire varier les deux en sens inverse les compose à mi-fondu et provoque un flash. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: 'linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.90) 45%, rgba(0,0,0,0.32) 100%)',
            }}
          />

          <p className="relative z-10 text-[11px] font-bold tracking-[0.22em] text-zinc-100 uppercase sm:text-xs lg:text-base 2xl:text-xl">
            {door.serviceName}
          </p>
          <h2
            className="font-display relative z-10 text-3xl uppercase sm:text-4xl lg:text-5xl 2xl:text-6xl"
            style={{ color: 'var(--theme-accent-bright)' }}
          >
            {door.verb}
          </h2>
          <p className="relative z-10 max-w-[46ch] text-sm text-zinc-300 sm:text-base lg:text-lg 2xl:text-xl">
            {/* La dernière phrase porte l'information pratique (réservation ou non) : elle est
                mise en gras pour se détacher de la phrase d'ambiance qui la précède. */}
            {(() => {
              const [first, ...rest] = door.lede.split(/\.\s+/)
              if (rest.length === 0) return door.lede
              return (
                <>
                  {first}. <span className="font-semibold text-zinc-100">{rest.join('. ')}</span>
                </>
              )
            })()}
          </p>
          {/* Hauteur figée sur deux créneaux : le filet se pose au même niveau dans les deux portes,
              que le service ait une ou deux plages horaires. */}
          <div className="relative z-10 mt-2 flex min-h-[3.75rem] flex-col gap-1 border-t border-white/10 pt-3 lg:min-h-[5.5rem] lg:gap-1.5 lg:pt-4 2xl:min-h-[6.25rem]">
            {door.slots.map((slot) => (
              <p
                key={slot.hours}
                // items-center et non items-baseline : une icône n'a pas de ligne de base,
                // elle flottait par rapport au texte de l'horaire.
                className="flex flex-wrap items-center gap-x-3 text-xs sm:text-[13px] lg:gap-x-5 lg:text-xl 2xl:gap-x-6 2xl:text-2xl"
              >
                {/* Pictogramme à la place du libellé ; le mot reste lisible par les lecteurs
                    d'écran via l'aria-label, et sert toujours de texte dans le bloc contact. */}
                {slot.icon &&
                  (() => {
                    const Icon = SLOT_ICONS[slot.icon]
                    return (
                      <Icon
                        className="size-[1.15em] shrink-0"
                        style={{ color: 'var(--theme-accent-bright)' }}
                        aria-label={slot.when}
                        role="img"
                      />
                    )
                  })()}
                {/* Le libellé étant rendu en pictogramme, les jours passent en gras pour porter
                    l'information. */}
                <DayRange value={slot.hours} className="text-zinc-200" boldDays />
              </p>
            ))}
          </div>

          {/* Seul élément cliquable de la carte, au même traitement que le bouton neutre de la
              home : fond opaque plutôt que translucide, qui prendrait la teinte de la photo. */}
          <a
            href={door.anchor}
            className="group/btn relative z-10 mt-4 inline-flex max-w-full items-center gap-2 self-start rounded-md bg-[#17130f] px-6 py-3 text-center text-xs font-bold tracking-[0.16em] whitespace-normal text-white uppercase transition-colors hover:bg-[#2a2521] sm:text-sm"
          >
            {door.ctaLabel}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      ))}
    </section>
  )
}

export const ServiceDoors = memo(ServiceDoorsBase)
