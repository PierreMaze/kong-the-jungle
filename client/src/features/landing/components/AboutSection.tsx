import { SectionShell } from '@/components/SectionShell'
import { ABOUT_TEXT } from '../constants/about.data'

interface AboutSectionProps {
  index: number
}

export function AboutSection({ index }: AboutSectionProps) {
  return (
    <SectionShell id="a-propos" eyebrow="Kong × The Jungle" title="À propos" index={index}>
      <p className="max-w-[70ch] text-sm text-zinc-300 sm:text-base lg:text-lg 2xl:text-xl">{ABOUT_TEXT}</p>
    </SectionShell>
  )
}
