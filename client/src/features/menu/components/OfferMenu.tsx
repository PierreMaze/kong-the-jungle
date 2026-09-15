import { useId, useState } from 'react'
import type { MenuCategoryData } from '@/constants/menuCategory.types'

interface OfferMenuProps {
  /** Nom de l'offre en sous-titre, ex. « Bodega » ou « Restaurant ». */
  name: string
  /** Marque associée, accolée au nom avec un tiret, ex. « The Jungle ». */
  brand: string
  categories: MenuCategoryData[]
  /** Libellé du bouton de dépliage (mobile uniquement). */
  toggleLabel: string
}

function MenuGroup({ category }: { category: MenuCategoryData }) {
  return (
    <div className="mb-8 break-inside-avoid last:mb-0">
      <h4
        className="font-display mb-4 text-base tracking-wide sm:text-lg"
        style={{ color: 'var(--theme-accent)' }}
      >
        {category.title}
      </h4>
      <ul className="flex flex-col">
        {category.dishes.map((dish) => (
          <li
            key={dish.name}
            className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5 last:border-b-0"
          >
            <div>
              <p className="text-sm text-zinc-100 sm:text-base">{dish.name}</p>
              <p className="mt-0.5 text-sm text-zinc-300 sm:text-base">{dish.description}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-zinc-300 tabular-nums sm:text-base">{dish.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Carte d'une offre, en pleine largeur sous le bloc de présentation.
 * - Desktop (sm+) : toutes les catégories affichées en colonnes, pas de bouton.
 * - Mobile : seule la première catégorie est visible ; un bouton déplie le reste.
 */
export function OfferMenu({ name, brand, categories, toggleLabel }: OfferMenuProps) {
  const [open, setOpen] = useState(false)
  const restId = useId()
  const [firstCategory, ...restCategories] = categories

  return (
    <div className="mt-10 border-t border-white/10 pt-8 sm:mt-14 sm:pt-10">
      <p
        className="mb-2 text-xs font-semibold tracking-[0.24em] uppercase sm:text-sm"
        style={{ color: 'var(--theme-accent)' }}
      >
        {name} — {brand}
      </p>
      {/* Légèrement en dessous du h2 « La Bodega » / « Le Restaurant » de la section au-dessus. */}
      <p className="font-display mb-6 text-2xl text-balance text-zinc-100 uppercase sm:text-3xl lg:text-4xl 2xl:text-5xl">
        La carte
      </p>

      <div className="sm:columns-2 sm:gap-10 lg:columns-3 lg:gap-14">
        {firstCategory && <MenuGroup category={firstCategory} />}

        {/* Reste des catégories : toujours affiché à partir de sm, dépliable en mobile */}
        <div id={restId} className={open ? 'contents' : 'hidden sm:contents'}>
          {restCategories.map((category) => (
            <MenuGroup key={category.id} category={category} />
          ))}
        </div>
      </div>

      {restCategories.length > 0 && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={restId}
          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase sm:hidden"
          style={{ color: 'var(--theme-accent-bright)' }}
        >
          <span aria-hidden="true" className={`inline-block transition-transform ${open ? 'rotate-180' : ''}`}>
            ▾
          </span>
          {open ? 'Replier la carte' : toggleLabel}
        </button>
      )}
    </div>
  )
}
