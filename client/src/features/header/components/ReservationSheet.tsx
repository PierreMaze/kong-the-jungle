import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'
import { THEFORK_URL_PLACEHOLDER } from '@/features/contact/constants/contact.constants'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'

interface ReservationSheetProps {
  open: boolean
  onClose: () => void
}

export function ReservationSheet({ open, onClose }: ReservationSheetProps) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div
        className="animate-fade-in fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Choisir une réservation"
        className="animate-slide-up fixed inset-x-0 bottom-0 z-[80] rounded-t-2xl border-t border-white/10 bg-zinc-950 px-6 pt-6 pb-8 sm:mx-auto sm:max-w-lg sm:px-8 sm:pb-10"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-xl text-zinc-100 sm:text-2xl">Réserver</h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="flex items-center justify-center rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={THEFORK_URL_PLACEHOLDER}
            onClick={onClose}
            className="flex flex-col gap-1 rounded-lg border border-white/10 px-5 py-4 transition-colors hover:border-[var(--theme-accent-bright,#e8c874)] hover:bg-white/5"
          >
            <span className="font-display text-lg text-zinc-100">Une table au restaurant</span>
            <span className="text-sm text-zinc-400">Réservation via TheFork</span>
          </a>

          <a
            href={`tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`}
            onClick={onClose}
            className="flex flex-col gap-1 rounded-lg border border-white/10 px-5 py-4 transition-colors hover:border-[var(--theme-accent-bright,#e8c874)] hover:bg-white/5"
          >
            <span className="font-display text-lg text-zinc-100">Un carré au club</span>
            <span className="text-sm text-zinc-400">Appeler pour réserver</span>
          </a>
        </div>
      </div>
    </>
  )
}
