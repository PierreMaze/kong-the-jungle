import { Link } from 'react-router'
import { FiInstagram } from 'react-icons/fi'
import { INSTAGRAM_URL } from '@/features/contact/constants/contact.constants'
import { SITE_BRAND } from '@/constants/siteBrand'

export function Footer() {
  return (
    <footer
      className="page-gutter w-full border-t border-white/10 py-10 text-center"
      style={{ backgroundColor: 'var(--theme-ground)' }}
    >
      <p className="font-display text-xs tracking-[0.3em] text-zinc-400 uppercase sm:text-sm">{SITE_BRAND.name}</p>
      <p className="mt-2 text-xs text-zinc-600 sm:text-sm">Danser · Vibrer · Briller</p>

      {INSTAGRAM_URL && (
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Suivre ${SITE_BRAND.name} sur Instagram`}
          title="Instagram"
          className="mt-5 inline-flex items-center justify-center text-zinc-400 transition-colors hover:text-zinc-200"
        >
          <FiInstagram size={22} />
        </a>
      )}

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
