import { useEffect } from 'react'
import { PageShell } from '@/layout/PageShell'
import { Footer } from '@/layout/Footer'
import { LandingHero } from '@/features/landing/components/LandingHero'
import { TeaserCard } from '@/features/landing/components/TeaserCard'
import { RESTAURANT_TEASER, CLUB_TEASER } from '@/features/landing/constants/teasers.data'
import { AboutSection } from '@/features/landing/components/AboutSection'
import { FaqSection } from '@/features/landing/components/FaqSection'

function HomePage() {
  useEffect(() => {
    document.title = 'Kong × The Jungle'
  }, [])

  return (
    <PageShell>
      <LandingHero />

      <div className="grid grid-cols-1 sm:grid-cols-2">
        <TeaserCard {...RESTAURANT_TEASER} />
        <TeaserCard {...CLUB_TEASER} />
      </div>

      <AboutSection index={0} />
      <FaqSection index={1} />

      <Footer />
    </PageShell>
  )
}

export default HomePage
