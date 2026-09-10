import { memo } from 'react'
import type { Theme } from '@/features/theme/constants/theme.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import { OPENING_HOURS, RESTAURANT_VENUE_SLOTS, VENUE_ADDRESS_PLACEHOLDER } from '../constants/contact.constants'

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
            {isRestaurant ? 'Horaires' : `Horaires — ${hours.label}`}
          </p>
          {isRestaurant ? (
            <div className="flex flex-col gap-2 text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl">
              {[
                RESTAURANT_VENUE_SLOTS.bodega,
                RESTAURANT_VENUE_SLOTS.restaurantMidi,
                RESTAURANT_VENUE_SLOTS.restaurantSoir,
              ].map((slot) => (
                <p key={slot.name}>
                  <span className="text-zinc-400">{slot.name} —</span> {slot.hours}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl">{hours.hours}</p>
          )}
        </div>

        <div>
          <p
            className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            {isRestaurant ? 'Réservation' : 'Réserver un carré'}
          </p>
          <a
            href={`tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`}
            aria-label={isRestaurant ? 'Appeler pour réserver une table' : 'Appeler pour réserver un carré'}
            className="text-base text-zinc-200 underline underline-offset-4 sm:text-lg lg:text-xl 2xl:text-2xl"
          >
            {isRestaurant ? 'Réserver une table' : 'Réserver un carré'}
          </a>
          {isRestaurant && (
            <p className="mt-1 text-xs text-zinc-500 sm:text-sm">Un seul numéro — précisez Bodega ou table.</p>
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
