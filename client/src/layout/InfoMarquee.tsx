import { memo, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

interface InfoMarqueeProps {
  items: ReactNode[]
}

/** Répété plusieurs fois pour garantir que le track dépasse toujours la largeur de l'écran, même en 2xl. */
const REPEAT_COUNT = 6

/** Vitesse cible en pixels/seconde — identique pour toutes les bannières, quelle que soit la longueur du contenu. */
const MARQUEE_SPEED_PX_PER_SEC = 60

function MarqueeTrack({ items, trackRef }: { items: ReactNode[]; trackRef?: React.RefObject<HTMLSpanElement | null> }) {
  return (
    <span
      ref={trackRef}
      className="flex shrink-0 items-center text-[11px] font-bold tracking-[0.18em] text-black uppercase sm:text-xs lg:text-sm"
    >
      {Array.from({ length: REPEAT_COUNT }, (_, repeatIndex) =>
        items.map((item, i) => (
          <span key={`${repeatIndex}-${i}`} className="flex shrink-0 items-center">
            <span className="mx-4 sm:mx-6">{item}</span>
            <span aria-hidden="true" className="text-black/50">
              •
            </span>
          </span>
        ))
      )}
    </span>
  )
}

function InfoMarqueeBase({ items }: InfoMarqueeProps) {
  const trackRef = useRef<HTMLSpanElement>(null)
  const [duration, setDuration] = useState<number | null>(null)

  useLayoutEffect(() => {
    const trackWidth = trackRef.current?.scrollWidth
    if (!trackWidth) return
    // L'animation translate de -50% sur la largeur totale (2 copies du track) : la distance parcourue équivaut à la largeur d'une copie.
    setDuration(trackWidth / MARQUEE_SPEED_PX_PER_SEC)
  }, [items])

  return (
    <div
      className="relative w-full overflow-hidden py-2.5 sm:py-3"
      style={{
        backgroundColor: 'var(--theme-accent-bright)',
        boxShadow: '0 0 32px 6px var(--theme-glow), 0 0 64px 12px var(--theme-glow)',
      }}
      aria-hidden="true"
    >
      <div
        className="marquee-track flex w-max whitespace-nowrap"
        style={duration ? { animationDuration: `${duration}s` } : undefined}
      >
        <MarqueeTrack items={items} trackRef={trackRef} />
        <MarqueeTrack items={items} />
      </div>
    </div>
  )
}

export const InfoMarquee = memo(InfoMarqueeBase)
