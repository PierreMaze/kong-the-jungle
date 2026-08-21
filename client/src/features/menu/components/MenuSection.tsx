import { SectionShell } from '@/components/SectionShell'
import { MenuCategory } from '@/components/MenuCategory'
import { MENU_CATEGORIES } from '../constants/menu.data'

interface MenuSectionProps {
  index: number
}

export function MenuSection({ index }: MenuSectionProps) {
  return (
    <SectionShell id="menu" eyebrow="La Bodega" title="La carte" index={index}>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3 lg:gap-14 2xl:gap-16">
        {MENU_CATEGORIES.map((category) => (
          <MenuCategory key={category.id} {...category} />
        ))}
      </div>
    </SectionShell>
  )
}
