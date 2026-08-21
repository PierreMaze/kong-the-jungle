import { SectionShell } from '@/components/SectionShell'
import { EventCard } from './EventCard'
import { CLUB_EVENTS } from '../constants/events.data'

interface ProgramSectionProps {
  index: number
}

export function ProgramSection({ index }: ProgramSectionProps) {
  return (
    <SectionShell id="programme" eyebrow="The Jungle" title="Nos soirées" index={index}>
      <div className="border-b border-white/10">
        {CLUB_EVENTS.map((event, eventIndex) => (
          <EventCard key={event.id} {...event} imageOnRight={eventIndex % 2 === 1} />
        ))}
      </div>
    </SectionShell>
  )
}
