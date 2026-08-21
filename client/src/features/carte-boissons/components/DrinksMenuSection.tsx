import { SectionShell } from '@/components/SectionShell'
import { MenuCategory } from '@/components/MenuCategory'
import { CLUB_DRINK_CATEGORIES } from '../constants/carte-boissons.data'

interface DrinksMenuSectionProps {
  index: number
}

export function DrinksMenuSection({ index }: DrinksMenuSectionProps) {
  return (
    <SectionShell id="carte-boissons" eyebrow="The Jungle" title="La carte des boissons" index={index}>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3 lg:gap-14 2xl:gap-16">
        {CLUB_DRINK_CATEGORIES.map((category) => (
          <MenuCategory key={category.id} {...category} />
        ))}
      </div>
    </SectionShell>
  )
}
