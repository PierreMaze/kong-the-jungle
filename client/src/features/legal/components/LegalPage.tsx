import { Children, isValidElement, type ReactElement, type ReactNode } from 'react'

interface LegalPageProps {
  title: string
  updatedAt: string
  children: ReactNode
  sources?: LegalSourcesProps['sources']
}

export function LegalPage({ title, updatedAt, children, sources }: LegalPageProps) {
  const sections = Children.toArray(children).filter(isValidElement) as ReactElement<LegalSectionProps>[]

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <header className="mb-10 sm:mb-14">
        <h1 className="font-display mb-3 text-3xl text-balance text-zinc-100 sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="text-sm text-zinc-500">Dernière mise à jour : {updatedAt}</p>
      </header>

      <nav aria-label="Sommaire" className="mb-12 rounded-lg border border-white/10 p-5 sm:mb-16 sm:p-6">
        <p
          className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm"
          style={{ color: 'var(--theme-accent)' }}
        >
          Sommaire
        </p>
        <ol className="flex flex-col gap-2 text-sm sm:text-base">
          {sections.map((section, i) => (
            <li key={section.props.title}>
              <a
                href={`#article-${i + 1}`}
                className="flex gap-3 text-zinc-300 underline-offset-4 transition-colors hover:text-zinc-100 hover:underline"
              >
                <span className="text-zinc-500" style={{ color: 'var(--theme-accent)' }}>
                  {i + 1}
                </span>
                {section.props.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-10 text-sm leading-relaxed text-zinc-300 sm:gap-12 sm:text-base">
        {sections.map((section, i) => (
          <LegalSection key={section.props.title} {...section.props} number={i + 1} />
        ))}
      </div>

      {sources && sources.length > 0 && <LegalSources sources={sources} />}
    </div>
  )
}

interface LegalSectionProps {
  title: string
  children: ReactNode
  /** Injecté automatiquement par LegalPage selon la position — ne pas fournir manuellement. */
  number?: number
}

export function LegalSection({ title, children, number }: LegalSectionProps) {
  return (
    <section id={number ? `article-${number}` : undefined} className="scroll-mt-24">
      <h2 className="font-display mb-3 text-lg text-balance text-zinc-100 sm:text-xl">
        {number !== undefined ? formatArticleLabel(number, title) : title}
      </h2>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  )
}

function formatArticleLabel(number: number, title: string) {
  return `Article ${number} — ${title}`
}

interface LegalSourcesProps {
  sources: { label: string; href: string }[]
}

export function LegalSources({ sources }: LegalSourcesProps) {
  return (
    <footer className="mt-14 rounded-lg border border-white/10 p-5 sm:mt-16 sm:p-6">
      <p
        className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase sm:text-sm"
        style={{ color: 'var(--theme-accent)' }}
      >
        Sources et textes de référence
      </p>
      <ul className="flex flex-col gap-2 text-sm sm:text-base">
        {sources.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline-offset-4 transition-colors hover:text-zinc-100 hover:underline"
            >
              {source.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
