import { PageShell } from '@/layout/PageShell'
import { PageMeta } from '@/features/seo/components/PageMeta'
import { buildNightClubJsonLd, toJsonLdGraph } from '@/features/seo/lib/structuredData'
import { Footer } from '@/layout/Footer'
import { Hero } from '@/features/theme/components/Hero'
import { VideoParallaxBanner } from '@/features/theme/components/VideoParallaxBanner'
import { ExperienceHighlight } from '@/features/experience/components/ExperienceHighlight'
import { DrinksMenuSection } from '@/features/carte-boissons/components/DrinksMenuSection'
import { ProgramSection } from '@/features/programme/components/ProgramSection'
import { VipSection } from '@/features/carre-vip/components/VipSection'
import { CLUB_GALLERY_PHOTOS } from '@/features/galerie/constants/gallery.data'
import { ContactInfo } from '@/features/contact/components/ContactInfo'
import { SectionShell } from '@/components/SectionShell'
import { InfoMarquee } from '@/layout/InfoMarquee'
import { CLUB_MARQUEE_ITEMS } from '@/constants/marquee.data'

const CLUB_JSON_LD = toJsonLdGraph(buildNightClubJsonLd())

function ClubPage() {
  return (
    <PageShell theme="club">
      <PageMeta route="/club" jsonLd={CLUB_JSON_LD} />
      <Hero theme="club" />
      <InfoMarquee items={CLUB_MARQUEE_ITEMS} />

      <ExperienceHighlight theme="club" photos={CLUB_GALLERY_PHOTOS} index={0} />

      <ProgramSection index={1} />

      <VideoParallaxBanner videoSrc="/img/hero-club-bg.mp4" tagline="La jungle s'anime dès la nuit tombée." />

      <DrinksMenuSection index={2} />

      <VipSection index={0} />

      <SectionShell id="contact" eyebrow="Infos pratiques" title="Nous trouver" index={1} glow>
        <ContactInfo theme="club" />
      </SectionShell>

      <Footer />
    </PageShell>
  )
}

export default ClubPage
