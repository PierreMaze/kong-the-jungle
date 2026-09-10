import { memo, type ReactNode } from 'react'

interface SectionShellProps {
  id: string
  eyebrow: string
  title: string
  /** Position de la section dans la page — détermine la teinte de fond alternée (0, 1, 2, 0, 1, 2...). */
  index: number
  /** Halo lumineux (couleur du thème) centré en bas de section, pour les sections de clôture. */
  glow?: boolean
  children: ReactNode
}

const SECTION_TONES = ['var(--section-tone-1)', 'var(--section-tone-2)', 'var(--section-tone-3)']

function SectionShellBase({ id, eyebrow, title, index, glow = false, children }: SectionShellProps) {
  const backgroundColor = SECTION_TONES[index % SECTION_TONES.length]

  return (
    <section
      id={id}
      className="page-gutter relative w-full overflow-hidden py-16 sm:py-20 lg:py-24 2xl:py-28"
      style={{ backgroundColor }}
    >
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -z-0 h-[85vw] max-h-[780px] w-[160vw] max-w-[1500px] -translate-x-1/2 translate-y-1/3 rounded-[100%]"
          style={{
            background:
              'radial-gradient(closest-side, color-mix(in srgb, var(--theme-accent-bright) 38%, transparent) 0%, color-mix(in srgb, var(--theme-accent-bright) 24%, transparent) 25%, color-mix(in srgb, var(--theme-accent-bright) 12%, transparent) 50%, color-mix(in srgb, var(--theme-accent-bright) 4%, transparent) 72%, transparent 90%)',
          }}
        />
      )}
      <div className="relative z-10 mx-auto max-w-6xl">
        <p
          className="mb-3 text-sm font-semibold tracking-[0.28em] uppercase sm:mb-4 sm:text-base lg:text-lg 2xl:text-xl"
          style={{ color: 'var(--theme-accent)' }}
        >
          {eyebrow}
        </p>
        <h2 className="font-display mb-10 text-3xl text-balance text-zinc-100 sm:mb-14 sm:text-4xl lg:text-5xl 2xl:text-6xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

export const SectionShell = memo(SectionShellBase)
