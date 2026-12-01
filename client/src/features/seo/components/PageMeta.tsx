import { DEFAULT_OG_IMAGE, PAGE_SEO, SITE_NAME, type SeoRoute } from '../constants/seo.constants'
import { absoluteUrl, type JsonLd } from '../lib/structuredData'
import { SITE_BRAND } from '@/constants/siteBrand'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface PageMetaProps {
  route: SeoRoute
  /** Données structurées propres à la page, injectées telles quelles dans un bloc JSON-LD. */
  jsonLd?: JsonLd
}

/**
 * Balises SEO d'une page. React 19 remonte automatiquement <title>, <meta> et <link> dans le
 * <head> : le prérendu Puppeteer les capture donc dans le HTML statique de chaque route.
 */
export function PageMeta({ route, jsonLd }: PageMetaProps) {
  const { title, description } = PAGE_SEO[route]
  const url = absoluteUrl(route)
  const image = absoluteUrl(DEFAULT_OG_IMAGE)
  const favicon = publicAssetUrl(SITE_BRAND.logoSrc ?? '/favicon-before.svg')

  return (
    <>
      <title>{title}</title>
      <link rel="icon" href={favicon} />
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />

      {/* Contenu issu de nos constantes ; `<` est échappé pour qu'un « </script> » ne puisse pas fermer le bloc. */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      )}
    </>
  )
}
