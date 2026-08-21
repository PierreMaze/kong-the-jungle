import { memo } from 'react'
import type { MenuCategoryData } from '@/constants/menuCategory.types'

function MenuCategoryBase({ title, dishes }: MenuCategoryData) {
  return (
    <div>
      <h3
        className="font-display mb-5 text-lg tracking-wide uppercase sm:mb-6 sm:text-xl lg:text-2xl 2xl:text-3xl"
        style={{ color: 'var(--theme-accent)' }}
      >
        {title}
      </h3>
      <ul className="flex flex-col gap-5 sm:gap-6 lg:gap-7">
        {dishes.map((dish) => (
          <li key={dish.name} className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-base text-zinc-100 sm:text-lg lg:text-xl 2xl:text-2xl">{dish.name}</p>
              <p className="text-sm text-zinc-400 sm:text-base lg:text-lg 2xl:text-xl">{dish.description}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-zinc-200 sm:text-base lg:text-lg 2xl:text-xl">
              {dish.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const MenuCategory = memo(MenuCategoryBase)
