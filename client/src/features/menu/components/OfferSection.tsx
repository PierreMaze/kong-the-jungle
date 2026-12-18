import { memo } from 'react'
import { OfferMenu } from './OfferMenu'
import { OFFERS, type OfferId } from '../constants/offer.data'
import { HoursLabel } from '@/features/contact/components/HoursLabel'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import { publicAssetUrl } from '@/lib/publicAssetUrl'
import { IS_BEFORE_BORDELAIS, SITE_BRAND } from '@/constants/siteBrand'

interface OfferSectionProps {
  offer: OfferId
  /** Position dans la page — détermine la teinte de fond alternée. */
  index: number
}

const SECTION_TONES = ['var(--section-tone-1)', 'var(--section-tone-2)', 'var(--section-tone-3)']

function OfferSectionBase({ offer, index }: OfferSectionProps) {
  const content = OFFERS[offer]
  const backgroundColor = SECTION_TONES[index % SECTION_TONES.length]
  const ctaHref = `tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`

  return (
    <section
      id={content.anchor}
      className="page-gutter relative w-full scroll-mt-[var(--site-header-h)] overflow-hidden py-16 sm:py-20 lg:py-24 2xl:py-28"
      style={{ backgroundColor }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Bloc de présentation + image — en miroir d'une offre à l'autre sur desktop */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12 lg:gap-16">
          <div className={`flex flex-col ${content.mediaFirst ? 'sm:order-2' : ''}`}>
            <p
              className="mb-3 text-xs font-semibold tracking-[0.24em] uppercase sm:text-sm"
              style={{ color: 'var(--theme-accent)' }}
            >
              {content.eyebrow}
            </p>
            <h2 className="font-display mb-4 text-3xl text-balance text-zinc-100 uppercase sm:text-4xl lg:text-5xl 2xl:text-6xl">
              {content.title}
            </h2>
            <div className="mb-5 flex flex-wrap items-center gap-2 self-start">
              {content.hoursLabels.map((slot) => (
                <span
                  key={slot}
                  className="inline-flex items-center rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase backdrop-blur-sm sm:text-xs"
                  style={{
                    borderColor: 'var(--theme-accent)',
                    color: 'var(--theme-accent-bright)',
                    backgroundColor: 'color-mix(in srgb, var(--theme-accent) 14%, transparent)',
                  }}
                >
                  <HoursLabel value={slot} />
                </span>
              ))}
            </div>
            <p className="max-w-[46ch] text-sm text-zinc-400 sm:text-base lg:text-lg">{content.lede}</p>
            <a
              href={ctaHref}
              className="mt-6 inline-block self-start rounded-md px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90 sm:text-sm"
              style={{ backgroundColor: 'var(--theme-accent-bright)', color: '#050403' }}
            >
              {content.ctaLabel}
            </a>
          </div>

          <img
            src={publicAssetUrl(content.imageSrc)}
            alt={content.imageAlt}
            loading="lazy"
            decoding="async"
            className={`aspect-[3/2] w-full rounded-sm object-cover sm:aspect-[4/5] sm:w-[42%] ${
              content.mediaFirst ? 'sm:order-1' : ''
            }`}
          />
        </div>

        <OfferMenu
          name={content.shortName}
          brand={IS_BEFORE_BORDELAIS ? SITE_BRAND.name : 'The Jungle'}
          categories={content.menu}
          toggleLabel={`Voir toute la carte ${content.shortName}`}
        />
      </div>
    </section>
  )
}

export const OfferSection = memo(OfferSectionBase)
