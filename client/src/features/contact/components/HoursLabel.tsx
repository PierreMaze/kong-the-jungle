import { DayRange } from './DayRange'

/** Barre verticale fine — sépare les jours de l'heure sans point. */
export function HoursDot() {
  return <span aria-hidden="true" className="mx-2.5 inline-block h-[0.85em] w-px shrink-0 translate-y-px bg-zinc-500" />
}

interface HoursLabelProps {
  value: string
  /** Classe appliquée aux segments de texte (le séparateur « / » et la puce gardent leur style). */
  className?: string
}

/**
 * Rend un libellé d'horaires : chaque « · » devient une puce ronde CSS,
 * le « / » entre deux plages reste un caractère, légèrement agrandi.
 * Ex. « Lundi au Vendredi · 12h – 14h / Vendredi au Samedi · 20h – 00h ».
 */
export function HoursLabel({ value, className }: HoursLabelProps) {
  const tokens = value.split(/ ([·/]) /)
  if (tokens.length < 2) return <span className={className}>{value}</span>

  return (
    <>
      {tokens.map((token, i) => {
        if (token === '·') return <HoursDot key={`dot-${i}`} />
        if (token === '/')
          return (
            <span key={`sep-${i}`} aria-hidden="true" className="mx-1.5 text-base leading-none">
              {token}
            </span>
          )
        return (
          <DayRange
            key={`part-${i}`}
            value={token}
            className={`whitespace-nowrap${className ? ` ${className}` : ''}`}
          />
        )
      })}
    </>
  )
}
