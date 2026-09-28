import { PageShell } from '@/layout/PageShell'
import { PageMeta } from '@/features/seo/components/PageMeta'
import {
  buildFaqPageJsonLd,
  buildNightClubJsonLd,
  buildRestaurantJsonLd,
  buildWebSiteJsonLd,
  toJsonLdGraph,
} from '@/features/seo/lib/structuredData'
import { Footer } from '@/layout/Footer'
import { LandingHero } from '@/features/landing/components/LandingHero'
import { TeaserCard } from '@/features/landing/components/TeaserCard'
import { RESTAURANT_TEASER, CLUB_TEASER } from '@/features/landing/constants/teasers.data'
import { OpeningHoursSection } from '@/features/landing/components/OpeningHoursSection'
import { AboutSection } from '@/features/landing/components/AboutSection'
import { FaqSection } from '@/features/landing/components/FaqSection'
import { FAQ_ITEMS } from '@/features/landing/constants/faq.data'

/** L'accueil présente tout le lieu : site, restaurant, club et FAQ affichée plus bas. */
const HOME_JSON_LD = toJsonLdGraph(
  buildWebSiteJsonLd(),
  buildRestaurantJsonLd(),
  buildNightClubJsonLd(),
  buildFaqPageJsonLd(FAQ_ITEMS)
)

function HomePage() {
  return (
    <PageShell>
      <PageMeta route="/" jsonLd={HOME_JSON_LD} />
      <LandingHero />
      <OpeningHoursSection index={1} />

      {/* Même mise en page que les cartes de la page restaurant : gouttière, fond de section
          et espacement entre les cartes, au lieu de deux blocs collés bord à bord. */}
      <section
        className="page-gutter relative isolate grid w-full grid-cols-1 gap-5 py-10 sm:gap-6 lg:grid-cols-2 lg:gap-8 lg:py-14"
        style={{ backgroundColor: 'var(--section-tone-1)' }}
      >
        <TeaserCard {...CLUB_TEASER} />
        <TeaserCard {...RESTAURANT_TEASER} />
      </section>

      <AboutSection index={1} />
      <FaqSection index={2} />

      <Footer />
    </PageShell>
  )
}

export default HomePage
