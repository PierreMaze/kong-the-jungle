import type { ReactNode } from 'react'
import { OPENING_HOURS, RESTAURANT_SERVICES, VENUE_ADDRESS } from '@/features/contact/constants/contact.constants'
import { DayRange } from '@/features/contact/components/DayRange'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

/**
 * La Bodega reste un item unique (un seul créneau). Le Restaurant est scindé en deux items
 * distincts — « Restaurant en semaine » (déjeuner) et « Restaurant le week-end » (dîner) — pour
 * que chaque créneau soit lisible séparément dans le bandeau. Les jours passent par `DayRange` —
 * la mise en majuscules est portée par le CSS du marquee (`uppercase`), un appel à
 * `.toUpperCase()` ne s'appliquant pas à du JSX.
 */
const BODEGA_ITEM: ReactNode = (
  <span key={RESTAURANT_SERVICES.bodega.name}>
    {RESTAURANT_SERVICES.bodega.name} — <DayRange value={RESTAURANT_SERVICES.bodega.slots[0].hours} />
  </span>
)

const RESTAURANT_WEEKDAY_ITEM: ReactNode = (
  <span key="restaurant-semaine">
    Restaurant en semaine — <DayRange value={RESTAURANT_SERVICES.restaurant.slots[0].hours} />
  </span>
)

const RESTAURANT_WEEKEND_ITEM: ReactNode = (
  <span key="restaurant-weekend">
    Restaurant le week-end — <DayRange value={RESTAURANT_SERVICES.restaurant.slots[1].hours} />
  </span>
)

const SERVICE_ITEMS: ReactNode[] = [
  BODEGA_ITEM,
  RESTAURANT_WEEKDAY_ITEM,
  RESTAURANT_WEEKEND_ITEM,
  'Réservez votre table',
]

export const RESTAURANT_MARQUEE_ITEMS: ReactNode[] = [...SERVICE_ITEMS, VENUE_ADDRESS]

export const CLUB_MARQUEE_ITEMS: ReactNode[] = [
  IS_BEFORE_BORDELAIS ? 'Le Club' : 'Kong - Le Club',
  VENUE_ADDRESS,
  <DayRange key="club-hours" value={OPENING_HOURS.club.hours} />,
  'Carrés VIP',
]
