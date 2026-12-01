import { memo } from 'react'
import type { ClubEvent } from '../constants/events.data'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface EventCardProps extends ClubEvent {
  imageOnRight?: boolean
}

function EventCardBase({
  dayLabel,
  title,
  description,
  tags,
  priceLabel,
  imageSrc,
  imageAlt,
  imageOnRight,
}: EventCardProps) {
  return (
    <div
      className={`flex flex-col gap-6 border-t border-white/10 py-8 sm:gap-8 sm:py-10 lg:gap-10 lg:py-12 2xl:gap-12 2xl:py-14 ${
        imageOnRight ? 'sm:flex-row-reverse' : 'sm:flex-row'
      } sm:items-center`}
    >
      <img
        src={publicAssetUrl(imageSrc)}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full shrink-0 rounded-sm object-cover sm:w-2/5"
      />

      <div className="flex flex-col gap-4 sm:gap-5">
        <p
          className="text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
          style={{ color: 'var(--theme-accent)' }}
        >
          {dayLabel}
        </p>
        <h3 className="font-display text-2xl text-zinc-100 sm:text-3xl lg:text-4xl 2xl:text-5xl">{title}</h3>
        <p className="max-w-[56ch] text-sm text-zinc-400 sm:text-base lg:text-lg 2xl:text-xl">{description}</p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 px-3 py-1 text-[11px] tracking-wide text-zinc-300 uppercase sm:text-xs lg:px-4 lg:py-1.5 lg:text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="font-display text-lg sm:text-xl lg:text-2xl" style={{ color: 'var(--theme-accent-bright)' }}>
          {priceLabel}
        </p>
      </div>
    </div>
  )
}

export const EventCard = memo(EventCardBase)
