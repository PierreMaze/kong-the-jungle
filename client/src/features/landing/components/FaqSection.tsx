import { SectionShell } from '@/components/SectionShell'
import { FaqItem } from './FaqItem'
import { FAQ_ITEMS } from '../constants/faq.data'

interface FaqSectionProps {
  index: number
}

export function FaqSection({ index }: FaqSectionProps) {
  return (
    <SectionShell id="faq" eyebrow="Questions fréquentes" title="FAQ" index={index}>
      <div className="border-b border-white/10">
        {FAQ_ITEMS.map((item) => (
          <FaqItem key={item.question} {...item} />
        ))}
      </div>
    </SectionShell>
  )
}
