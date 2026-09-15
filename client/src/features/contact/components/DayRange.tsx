interface DayRangeProps {
  /** Ex. « Mardi au Jeudi, 17h – 00h ». */
  value: string
  className?: string
  /** Met en semi-gras les seuls noms de jours, sans toucher aux heures. */
  boldDays?: boolean
}

/**
 * Rend une plage d'horaires en mettant les jours en semi-gras si demandé.
 */
export function DayRange({ value, className, boldDays }: DayRangeProps) {
  if (!boldDays) return <span className={className}>{value}</span>

  // Le dernier fragment colle le jour à l'heure (« Jeudi, 17h – 00h ») : on isole
  // le jour sur la virgule pour ne mettre en gras que lui.
  const [day, ...rest] = value.trim().split(',')
  const hours = rest.length > 0 ? `,${rest.join(',')}` : ''

  return (
    <span className={className}>
      <span className="font-semibold">{day}</span>
      {hours}
    </span>
  )
}
