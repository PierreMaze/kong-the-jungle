import { SectionShell } from '@/components/SectionShell'
import { OPENING_HOURS, RESTAURANT_SERVICES, type VenueService } from '@/features/contact/constants/contact.constants'

const SERVICES: VenueService[] = [
  RESTAURANT_SERVICES.bodega,
  RESTAURANT_SERVICES.restaurant,
  {
    name: OPENING_HOURS.club.label,
    kind: 'Club',
    slots: [
      {
        when: 'La nuit',
        label: `${OPENING_HOURS.club.days} · ${OPENING_HOURS.club.time}`,
        hours: OPENING_HOURS.club.hours,
      },
    ],
  },
]

interface OpeningHoursSectionProps {
  index: number
}

export function OpeningHoursSection({ index }: OpeningHoursSectionProps) {
  return (
    <SectionShell id="horaires" eyebrow="Préparer votre visite" title="Nos horaires" index={index}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
        {SERVICES.map((service) => (
          <div key={service.name} className="border-t border-white/15 pt-6">
            <p className="mb-2 text-sm text-zinc-400 sm:text-base">{service.kind}</p>
            <h3 className="font-display text-2xl text-zinc-100 sm:text-3xl">{service.name}</h3>
            <dl className="mt-6 space-y-6">
              {service.slots.map((slot) => {
                const [days, time] = slot.label.split(' · ')

                return (
                  <div key={slot.hours}>
                    <dt className="mb-2 text-sm font-medium sm:text-base" style={{ color: 'var(--theme-accent)' }}>
                      {slot.when}
                    </dt>
                    <dd>
                      <span className="block text-base text-zinc-300 sm:text-lg">{days}</span>
                      <span className="mt-1 block text-2xl font-semibold text-zinc-100 tabular-nums sm:text-3xl">
                        {time}
                      </span>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
