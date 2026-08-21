import { useEffect, type ReactNode } from 'react'
import type { Theme } from '@/features/theme/constants/theme.constants'
import { AmbientBackground } from './AmbientBackground'
import { SiteHeader } from '@/features/header/components/SiteHeader'

interface PageShellProps {
  theme?: Theme
  children: ReactNode
}

export function PageShell({ theme, children }: PageShellProps) {
  useEffect(() => {
    if (theme) {
      document.documentElement.dataset.theme = theme
    } else {
      delete document.documentElement.dataset.theme
    }
  }, [theme])

  return (
    <>
      <SiteHeader />
      <main className="relative" style={{ paddingTop: 'var(--site-header-h)' }}>
        {theme && <AmbientBackground theme={theme} />}
        {children}
      </main>
    </>
  )
}
