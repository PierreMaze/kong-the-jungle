import { PageShell } from '@/layout/PageShell'
import { PageMeta } from '@/features/seo/components/PageMeta'
import { buildRestaurantJsonLd, toJsonLdGraph } from '@/features/seo/lib/structuredData'
import { Footer } from '@/layout/Footer'
import { Hero } from '@/features/theme/components/Hero'
import { OfferSection } from '@/features/menu/components/OfferSection'
import { OfferSeparator } from '@/features/menu/components/OfferSeparator'
import { ServiceDoors } from '@/features/menu/components/ServiceDoors'
import { ExperienceHighlight } from '@/features/experience/components/ExperienceHighlight'
import { RESTAURANT_GALLERY_PHOTOS } from '@/features/galerie/constants/gallery.data'
import { ContactInfo } from '@/features/contact/components/ContactInfo'
import { SectionShell } from '@/components/SectionShell'
import { InfoMarquee } from '@/layout/InfoMarquee'
import { RESTAURANT_MARQUEE_ITEMS } from '@/constants/marquee.data'
import { CtaVideoBanner } from '@/features/theme/components/CtaVideoBanner'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'

const RESTAURANT_JSON_LD = toJsonLdGraph(buildRestaurantJsonLd())

function RestaurantPage() {
  return (
    <PageShell theme="restaurant">
      <PageMeta route="/restauration" jsonLd={RESTAURANT_JSON_LD} />
      <Hero theme="restaurant" />
      <InfoMarquee items={RESTAURANT_MARQUEE_ITEMS} />

      <ServiceDoors />

      <ExperienceHighlight theme="restaurant" photos={RESTAURANT_GALLERY_PHOTOS} index={1} />

      <OfferSection offer="bodega" index={2} />
      <OfferSeparator />
      <OfferSection offer="restaurant" index={3} />

      <CtaVideoBanner
        videoSrc="/img/paralax-restau.mp4"
        title="Réservez votre table"
        ctaLabel="Réservé"
        ctaHref={`tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`}
      />

      <SectionShell id="contact" eyebrow="Infos pratiques" title="Nous trouver" index={0} glow>
        <ContactInfo theme="restaurant" />
      </SectionShell>

      <Footer />
    </PageShell>
  )
}

export default RestaurantPage
