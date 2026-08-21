import { memo } from 'react'
import type { Theme } from '@/features/theme/constants/theme.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import { OPENING_HOURS, VENUE_ADDRESS_PLACEHOLDER, THEFORK_URL_PLACEHOLDER } from '../constants/contact.constants'

interface ContactInfoProps {
  theme: Theme
}

function ContactInfoBase({ theme }: ContactInfoProps) {
  const hours = OPENING_HOURS[theme]
  const isRestaurant = theme === 'restaurant'

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-8 sm:flex-row sm:gap-16 lg:gap-24 2xl:gap-32">
        <div>
          <p
            className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            Adresse
          </p>
          <p className="text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl">{VENUE_ADDRESS_PLACEHOLDER}</p>
        </div>

        <div>
          <p
            className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            Horaires — {hours.label}
          </p>
          <p className="text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl">{hours.hours}</p>
        </div>

        <div>
          <p
            className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            {isRestaurant ? 'Réservation' : 'Réserver un carré'}
          </p>
          {isRestaurant ? (
            <a
              href={THEFORK_URL_PLACEHOLDER}
              className="text-base text-zinc-200 underline underline-offset-4 sm:text-lg lg:text-xl 2xl:text-2xl"
            >
              Réserver sur TheFork
            </a>
          ) : (
            <a
              href={`tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`}
              aria-label="Appeler pour réserver un carré"
              className="text-base text-zinc-200 underline underline-offset-4 sm:text-lg lg:text-xl 2xl:text-2xl"
            >
              Réserver un carré
            </a>
          )}
        </div>
      </div>

      <iframe
        title="Localisation sur Google Maps"
        src="https://www.google.com/maps?q=Bordeaux,France&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full rounded-sm border border-white/10 sm:h-96"
      />
    </div>
  )
}

export const ContactInfo = memo(ContactInfoBase)
