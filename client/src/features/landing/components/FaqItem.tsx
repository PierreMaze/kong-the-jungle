import { memo } from 'react'
import type { FaqItem as FaqItemData } from '../constants/faq.data'

function FaqItemBase({ question, answer }: FaqItemData) {
  return (
    <div className="border-t border-white/10 py-6 sm:py-7">
      <h3 className="font-display mb-2 text-lg text-zinc-100 sm:text-xl lg:text-2xl">{question}</h3>
      <p className="text-sm text-zinc-400 sm:text-base lg:text-lg">{answer}</p>
    </div>
  )
}

export const FaqItem = memo(FaqItemBase)
