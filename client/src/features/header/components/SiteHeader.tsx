import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { FiMenu, FiX } from 'react-icons/fi'
import { ReservationSheet } from './ReservationSheet'
import { ThemedLogo } from './ThemedLogo'
import {
  LOGO_VARIANT_LABEL,
  LOGO_VARIANT_ORDER,
  LOGO_VARIANT_SWATCH,
  LOGO_VARIANT_WAVE_GRADIENT,
  useLogoVariantStore,
} from '../store/logoVariantStore'

const NAV_ITEMS = [
  { path: '/restaurant', label: 'Restaurant' },
  { path: '/club', label: 'Club' },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const location = useLocation()
  const logoVariant = useLogoVariantStore((state) => state.variant)
  const toggleLogoVariant = useLogoVariantStore((state) => state.toggle)
  const nextLogoVariant = LOGO_VARIANT_ORDER[(LOGO_VARIANT_ORDER.indexOf(logoVariant) + 1) % LOGO_VARIANT_ORDER.length]

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 flex h-16 items-center border-b border-white/10 bg-zinc-950/80 px-6 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ThemedLogo className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
            <span className="font-display text-lg text-zinc-100 sm:text-xl">Kong</span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? 'bg-white/10 text-zinc-100' : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <button
              onClick={toggleLogoVariant}
              aria-label={`Basculer le logo en version ${LOGO_VARIANT_LABEL[nextLogoVariant]}`}
              title="Changer la couleur du logo"
              className="ml-2 flex items-center justify-center rounded-md border border-zinc-700 p-2 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              <span
                aria-hidden="true"
                className={`block h-4 w-4 rounded-full border border-white/30 ${logoVariant === 'wave' ? 'animate-logo-wave' : ''}`}
                style={{
                  background: logoVariant === 'wave' ? LOGO_VARIANT_WAVE_GRADIENT : LOGO_VARIANT_SWATCH[logoVariant],
                }}
              />
            </button>
            <button
              onClick={() => setSheetOpen(true)}
              className="rounded-md px-4 py-2 text-sm font-bold tracking-wide text-black uppercase transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--theme-accent-bright, #e8c874)' }}
            >
              Réserver
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            className="flex items-center justify-center rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-100 md:hidden"
          >
            <FiMenu size={22} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <>
          <div
            className="animate-fade-in fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-x-0 top-16 z-[56] border-b border-white/10 bg-zinc-950 px-6 py-4 md:hidden">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                <ThemedLogo className="h-9 w-9 object-contain" />
                <span className="font-display text-lg text-zinc-100">Kong</span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="flex items-center justify-center rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-100"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-lg px-4 py-3 text-base font-medium tracking-wide transition-colors ${
                      isActive ? 'bg-white/10 text-zinc-100' : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <button
                onClick={toggleLogoVariant}
                className="mt-2 flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-4 py-3 text-center text-sm font-medium tracking-wide text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
              >
                <span
                  aria-hidden="true"
                  className={`block h-3.5 w-3.5 rounded-full border border-white/30 ${logoVariant === 'wave' ? 'animate-logo-wave' : ''}`}
                  style={{
                    background: logoVariant === 'wave' ? LOGO_VARIANT_WAVE_GRADIENT : LOGO_VARIANT_SWATCH[logoVariant],
                  }}
                />
                Logo {LOGO_VARIANT_LABEL[logoVariant]}
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setSheetOpen(true)
                }}
                className="rounded-md px-4 py-3 text-center text-base font-bold tracking-wide text-black uppercase transition-opacity hover:opacity-90"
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
