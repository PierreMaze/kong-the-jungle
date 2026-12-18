import { SectionShell } from '@/components/SectionShell'
import { EventCard } from './EventCard'
import { CLUB_EVENTS } from '../constants/events.data'
import { IS_BEFORE_BORDELAIS } from '@/constants/siteBrand'

interface ProgramSectionProps {
  index: number
}

export function ProgramSection({ index }: ProgramSectionProps) {
  return (
    <SectionShell id="programme" eyebrow={IS_BEFORE_BORDELAIS ? 'Club' : 'Kong'} title="Nos soirées" index={index}>
      <div className="border-b border-white/10">
        {CLUB_EVENTS.map((event, eventIndex) => (
          <EventCard key={event.id} {...event} imageOnRight={eventIndex % 2 === 1} />
        ))}
      </div>
    </SectionShell>
  )
}
