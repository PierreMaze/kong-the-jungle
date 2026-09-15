import { memo, type ReactNode } from 'react'

interface InfoMarqueeProps {
  items: ReactNode[]
}

/** Répété plusieurs fois pour garantir que le track dépasse toujours la largeur de l'écran, même en 2xl. */
const REPEAT_COUNT = 6

function MarqueeTrack({ items }: { items: ReactNode[] }) {
  return (
    <span className="marquee-track flex shrink-0 items-center text-[11px] font-bold tracking-[0.18em] text-black uppercase sm:text-xs lg:text-sm">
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
  return (
    <div
      className="relative w-full overflow-hidden py-2.5 sm:py-3"
      style={{
        backgroundColor: 'var(--theme-accent-bright)',
        boxShadow: '0 0 32px 6px var(--theme-glow), 0 0 64px 12px var(--theme-glow)',
      }}
      aria-hidden="true"
    >
      <div className="flex w-max whitespace-nowrap">
        <MarqueeTrack items={items} />
        <MarqueeTrack items={items} />
      </div>
    </div>
  )
}

export const InfoMarquee = memo(InfoMarqueeBase)
