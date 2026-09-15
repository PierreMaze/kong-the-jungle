import { memo } from 'react'
import type { Theme } from '@/features/theme/constants/theme.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import {
  OPENING_HOURS,
  RESTAURANT_SERVICES,
  VENUE_ADDRESS_LINES,
  VENUE_MAPS_QUERY,
} from '../constants/contact.constants'
import { DayRange } from './DayRange'

interface ContactInfoProps {
  theme: Theme
}

function ContactInfoBase({ theme }: ContactInfoProps) {
  const hours = OPENING_HOURS[theme]
  const isRestaurant = theme === 'restaurant'

  return (
    <div className="flex flex-col gap-10">
      {/* Adresse et Réservation gardent leur largeur de contenu (fit-content) ; Horaires, qui porte
          les libellés les plus longs, prend l'espace restant. `justify-between` répartit les 3
          colonnes sur toute la largeur au lieu de les laisser collées à gauche. */}
      <div className="flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-12 sm:gap-y-8 lg:gap-x-16 2xl:gap-x-20">
        <div className="sm:shrink-0">
          <p
            className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            Adresse
          </p>
          <p className="text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl">
            {VENUE_ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <div>
          <p
            className="mb-2 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            {isRestaurant ? 'Horaires' : `Horaires — ${hours.label}`}
          </p>
          {isRestaurant ? (
            <div className="flex flex-col gap-4 text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl">
              {[RESTAURANT_SERVICES.bodega, RESTAURANT_SERVICES.restaurant].map((service) => (
                <div key={service.name}>
                  <p className="text-zinc-400">{service.name}</p>
                  {service.slots.map((slot) => (
                    <p key={slot.hours}>
                      {/* Le créneau peut revenir à la ligne sur les petits écrans. */}
                      {slot.when && <span className="text-zinc-500">{slot.when} — </span>}
                      <DayRange value={slot.hours} className="inline-block" />
                    </p>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <DayRange value={hours.hours} className="text-base text-zinc-200 sm:text-lg lg:text-xl 2xl:text-2xl" />
          )}
        </div>

        <div className="sm:shrink-0">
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
        </div>
      </div>

      <iframe
        title="Localisation sur Google Maps"
        src={`https://www.google.com/maps?q=${VENUE_MAPS_QUERY}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full rounded-sm border border-white/10 sm:h-96"
      />
    </div>
  )
}

export const ContactInfo = memo(ContactInfoBase)
