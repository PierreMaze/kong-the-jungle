import { Link } from 'react-router'

export function Footer() {
  return (
    <footer
      className="page-gutter w-full border-t border-white/10 py-10 text-center"
      style={{ backgroundColor: 'var(--theme-ground)' }}
    >
      <p className="font-display text-xs tracking-[0.3em] text-zinc-400 uppercase sm:text-sm">Kong × The Jungle</p>
      <p className="mt-2 text-xs text-zinc-600 sm:text-sm">Danser · Vibrer · Briller</p>
      <nav className="mt-6 flex justify-center gap-6 text-xs text-zinc-600 sm:text-sm">
        <Link to="/mentions-legales" className="hover:text-zinc-400">
          Mentions légales
        </Link>
        <Link to="/confidentialite" className="hover:text-zinc-400">
          Confidentialité
        </Link>
      </nav>
    </footer>
  )
}
