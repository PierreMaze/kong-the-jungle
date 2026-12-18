import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { FiEyeOff, FiInstagram, FiMenu, FiSettings, FiX } from 'react-icons/fi'
import { ReservationSheet } from './ReservationSheet'
import { ThemedLogo } from './ThemedLogo'
import { SITE_BRAND } from '@/constants/siteBrand'
import { INSTAGRAM_URL } from '@/features/contact/constants/contact.constants'
import {
  LOGO_VARIANT_LABEL,
  LOGO_VARIANT_ORDER,
  LOGO_VARIANT_SWATCH,
  LOGO_VARIANT_GRADIENT,
  useLogoVariantStore,
} from '../store/logoVariantStore'
import {
  ACCENT_VARIANT_LABEL,
  ACCENT_VARIANT_ORDER,
  ACCENT_VARIANT_PALETTE,
  ACCENT_VARIANT_SWATCH,
  useAccentVariantStore,
} from '../store/accentVariantStore'

// Le club précède la restauration dans la navigation.
const NAV_ITEMS = [
  { path: '/club', label: 'Le Club' },
  { path: '/restauration', label: 'La Restauration' },
]

/** Clé localStorage pour la visibilité des boutons de démo (logo/palette) — persiste entre pages. */
const DEV_TOOLS_STORAGE_KEY = 'kong-dev-tools-visible'

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [devToolsVisible, setDevToolsVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(DEV_TOOLS_STORAGE_KEY) === 'true'
  })
  const location = useLocation()
  const logoVariant = useLogoVariantStore((state) => state.variant)
  const toggleLogoVariant = useLogoVariantStore((state) => state.toggle)
  const nextLogoVariant = LOGO_VARIANT_ORDER[(LOGO_VARIANT_ORDER.indexOf(logoVariant) + 1) % LOGO_VARIANT_ORDER.length]

  const accentVariant = useAccentVariantStore((state) => state.variant)
  const toggleAccentVariant = useAccentVariantStore((state) => state.toggle)
  const nextAccentVariant =
    ACCENT_VARIANT_ORDER[(ACCENT_VARIANT_ORDER.indexOf(accentVariant) + 1) % ACCENT_VARIANT_ORDER.length]

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Démo temporaire : applique la palette "verre" choisie sur les variables --theme-accent* du site,
  // uniquement hors thème club — le violet du Kong reste fixe et ne doit jamais être écrasé.
  useEffect(() => {
    const root = document.documentElement.style
    if (location.pathname === '/club') {
      root.removeProperty('--theme-accent')
      root.removeProperty('--theme-accent-bright')
      root.removeProperty('--theme-glow')
      return
    }
    const palette = ACCENT_VARIANT_PALETTE[accentVariant]
    root.setProperty('--theme-accent', palette.accent)
    root.setProperty('--theme-accent-bright', palette.bright)
    root.setProperty('--theme-glow', palette.glow)
  }, [accentVariant, location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  const toggleDevTools = () => {
    setDevToolsVisible((visible) => {
      const next = !visible
      window.localStorage.setItem(DEV_TOOLS_STORAGE_KEY, String(next))
      return next
    })
  }

  // Déclencheur caché : 5 clics rapprochés dans la zone vide à droite du header basculent les
  // outils de démo, sans bouton visible. Le compteur expire s'il s'écoule plus d'1s entre 2 clics.
  const secretClickCount = useRef(0)
  const secretClickTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const handleSecretZoneClick = () => {
    secretClickCount.current += 1
    if (secretClickTimer.current) clearTimeout(secretClickTimer.current)
    if (secretClickCount.current >= 5) {
      secretClickCount.current = 0
      toggleDevTools()
      return
    }
    secretClickTimer.current = setTimeout(() => {
      secretClickCount.current = 0
    }, 1000)
  }

  return (
    <>
      <nav className="fixed-layer bottom-auto z-50 flex h-16 items-center border-b border-white/10 bg-zinc-950/80 px-6 backdrop-blur-md md:h-20">
        {/* Zone invisible entre le bord droit du contenu centré (max-w-6xl) et le bord de l'écran —
            5 clics rapprochés y basculent les outils de démo (logo/palette), sans contrôle visible.
            N'existe qu'au-delà de max-w-6xl (1152px + gouttières), donc seulement en grand écran. */}
        <button
          type="button"
          onClick={handleSecretZoneClick}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-y-0 right-0 hidden w-[clamp(0px,calc((100%-1152px)/2),96px)] [@media(min-width:1248px)]:block"
        />
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2 md:gap-3">
            {SITE_BRAND.logoSrc && <ThemedLogo className="h-9 w-9 object-contain sm:h-10 sm:w-10 md:h-16 md:w-16" />}
            <span className="font-display font-display-black text-lg whitespace-nowrap text-zinc-100 uppercase sm:text-xl md:text-2xl">
              {SITE_BRAND.name}
            </span>
          </Link>

          <div className="hidden shrink-0 items-center gap-6 lg:flex xl:gap-8">
            <div className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-lg px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase transition-colors sm:text-sm ${
                      isActive ? 'bg-white/10 text-zinc-100' : 'text-zinc-200 hover:bg-white/5 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
            {INSTAGRAM_URL && (
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Suivre ${SITE_BRAND.name} sur Instagram`}
                title="Instagram"
                className="flex h-11 w-11 shrink-0 items-center justify-center text-zinc-300 transition-colors hover:text-zinc-100"
              >
                <FiInstagram size={28} />
              </a>
            )}
            <button
              onClick={() => setSheetOpen(true)}
              className="rounded-md px-6 py-3 text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:text-sm"
              style={{ backgroundColor: 'var(--theme-accent-bright, #e8c874)' }}
            >
              Réserver
            </button>
            {devToolsVisible && (
              <>
                {SITE_BRAND.logoSrc && (
                  <button
                    onClick={toggleLogoVariant}
                    aria-label={`Basculer le logo en version ${LOGO_VARIANT_LABEL[nextLogoVariant]}`}
                    title="Changer la couleur du logo"
                    className="ml-1 flex items-center justify-center p-2 text-zinc-300 transition-colors hover:text-zinc-100"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-4 w-4 rounded-full border border-white/30 ${LOGO_VARIANT_GRADIENT[logoVariant] ? 'animate-logo-wave' : ''}`}
                      style={{
                        background: LOGO_VARIANT_GRADIENT[logoVariant] ?? LOGO_VARIANT_SWATCH[logoVariant],
                      }}
                    />
                  </button>
                )}
                {location.pathname !== '/club' && (
                  <button
                    onClick={toggleAccentVariant}
                    aria-label={`Essayer la palette ${ACCENT_VARIANT_LABEL[nextAccentVariant]}`}
                    title={`Palette d'accent : ${ACCENT_VARIANT_LABEL[accentVariant]} (cliquer pour essayer une autre teinte)`}
                    className="flex items-center justify-center p-2 text-zinc-300 transition-colors hover:text-zinc-100"
                  >
                    <span
                      aria-hidden="true"
                      className="block h-4 w-4 rounded-full border border-white/30"
                      style={{ backgroundColor: ACCENT_VARIANT_SWATCH[accentVariant] }}
                    />
                  </button>
                )}
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            className="flex items-center justify-center rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-100 lg:hidden"
          >
            <FiMenu size={22} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <>
          <div
            className="animate-fade-in fixed-layer z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed-layer top-16 bottom-auto z-[56] max-h-[calc(100dvh-var(--site-header-h))] overflow-y-auto border-b border-white/10 bg-zinc-950 px-6 py-4 md:top-20 lg:hidden">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                {SITE_BRAND.logoSrc && <ThemedLogo className="h-9 w-9 object-contain" />}
                <span className="font-display font-display-black text-sm text-zinc-100 uppercase sm:text-base">
                  {SITE_BRAND.name}
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="flex items-center justify-center rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-100"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-lg px-4 py-3 text-base font-bold tracking-[0.16em] uppercase transition-colors ${
                      isActive ? 'bg-white/10 text-zinc-100' : 'text-zinc-200 hover:bg-white/5 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <button
                onClick={toggleDevTools}
                className="mt-2 flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-3 text-center text-sm font-medium tracking-wide text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
              >
                {devToolsVisible ? <FiEyeOff size={16} /> : <FiSettings size={16} />}
                {devToolsVisible ? 'Masquer les outils de démo' : 'Afficher les outils de démo'}
              </button>
              {devToolsVisible && SITE_BRAND.logoSrc && (
                <button
                  onClick={toggleLogoVariant}
                  className="mt-2 flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-3 text-center text-sm font-medium tracking-wide text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-3.5 w-3.5 rounded-full border border-white/30 ${LOGO_VARIANT_GRADIENT[logoVariant] ? 'animate-logo-wave' : ''}`}
                    style={{
                      background: LOGO_VARIANT_GRADIENT[logoVariant] ?? LOGO_VARIANT_SWATCH[logoVariant],
                    }}
                  />
                  Logo {LOGO_VARIANT_LABEL[logoVariant]}
                </button>
              )}
              {devToolsVisible && location.pathname !== '/club' && (
                <button
                  onClick={toggleAccentVariant}
                  className="mt-2 flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-3 text-center text-sm font-medium tracking-wide text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
                >
                  <span
                    aria-hidden="true"
                    className="block h-3.5 w-3.5 rounded-full border border-white/30"
                    style={{ backgroundColor: ACCENT_VARIANT_SWATCH[accentVariant] }}
                  />
                  Palette {ACCENT_VARIANT_LABEL[accentVariant]}
                </button>
              )}
              {INSTAGRAM_URL && (
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Suivre ${SITE_BRAND.name} sur Instagram`}
                  className="mt-2 flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-medium tracking-wide text-zinc-300 transition-colors hover:text-zinc-100"
                >
                  <FiInstagram size={20} />
                  Instagram
                </a>
              )}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setSheetOpen(true)
                }}
                className="rounded-md px-6 py-3 text-center text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:text-sm"
                style={{ backgroundColor: 'var(--theme-accent-bright, #e8c874)' }}
              >
                Réserver
              </button>
            </div>
          </div>
        </>
      )}

      <ReservationSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </>
  )
}
