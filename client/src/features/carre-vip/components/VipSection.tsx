import { SectionShell } from '@/components/SectionShell'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '../constants/vip.constants'

interface VipSectionProps {
  index: number
}

export function VipSection({ index }: VipSectionProps) {
  return (
    <SectionShell id="carre-vip" eyebrow="The Jungle" title="Carrés & bouteilles" index={index}>
      <p className="mb-8 max-w-[60ch] text-sm text-zinc-400 sm:mb-10 sm:text-base lg:text-lg 2xl:text-xl">
        Des carrés réservables sous les fleurs et les néons, avec service de bouteilles à table. Appelez-nous pour
        connaître les disponibilités et formules du soir.
      </p>

      <a
        href={`tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`}
        aria-label="Appeler pour réserver un carré"
        className="inline-block rounded-md px-8 py-4 text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:px-9 sm:text-sm lg:px-11 lg:py-4.5 lg:text-base 2xl:px-14 2xl:py-6 2xl:text-lg"
        style={{ backgroundColor: 'var(--theme-accent-bright)' }}
      >
        Réserver un carré
      </a>
    </SectionShell>
  )
}
