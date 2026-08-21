import { useEffect } from 'react'
import { PageShell } from '@/layout/PageShell'
import { Footer } from '@/layout/Footer'
import { Hero } from '@/features/theme/components/Hero'
import { ExperienceHighlight } from '@/features/experience/components/ExperienceHighlight'
import { MenuSection } from '@/features/menu/components/MenuSection'
import { RESTAURANT_GALLERY_PHOTOS } from '@/features/galerie/constants/gallery.data'
import { ContactInfo } from '@/features/contact/components/ContactInfo'
import { SectionShell } from '@/components/SectionShell'
import { InfoMarquee } from '@/layout/InfoMarquee'
import { RESTAURANT_MARQUEE_ITEMS } from '@/constants/marquee.data'
import { CtaVideoBanner } from '@/features/theme/components/CtaVideoBanner'
import { THEFORK_URL_PLACEHOLDER } from '@/features/contact/constants/contact.constants'

function RestaurantPage() {
  useEffect(() => {
    document.title = 'Restaurant — Kong × The Jungle'
  }, [])

  return (
    <PageShell theme="restaurant">
      <Hero theme="restaurant" />
      <InfoMarquee items={RESTAURANT_MARQUEE_ITEMS} />

      <MenuSection index={0} />

      <ExperienceHighlight theme="restaurant" photos={RESTAURANT_GALLERY_PHOTOS} index={1} />

      <CtaVideoBanner
        videoSrc="/img/paralax-restau.mp4"
        eyebrow="La Bodega"
        title="Réservez votre table"
        ctaLabel="Réserver sur TheFork"
        ctaHref={THEFORK_URL_PLACEHOLDER}
      />

      <SectionShell id="contact" eyebrow="Infos pratiques" title="Nous trouver" index={2} glow>
        <ContactInfo theme="restaurant" />
      </SectionShell>

      <Footer />
    </PageShell>
  )
}

export default RestaurantPage
