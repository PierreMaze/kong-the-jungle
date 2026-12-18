export type SiteBrandVariant = 'beforeBordelais' | 'kongTheJungle'

interface SiteBrand {
  name: string
  /** Null means the brand name itself is used as the wordmark. */
  logoSrc: string | null
  socialImage: string
  alternateNames: string[]
}

/** Change this value to switch the whole site between the two identities. */
export const SITE_BRAND_VARIANT: SiteBrandVariant = 'beforeBordelais'

const SITE_BRANDS: Record<SiteBrandVariant, SiteBrand> = {
  beforeBordelais: {
    name: 'Le Before Bordelais',
    logoSrc: null,
    socialImage: '/img/bodega-salle-1.jpeg',
    alternateNames: ['Le Before', 'Before Bordelais'],
  },
  kongTheJungle: {
    name: 'Kong × The Jungle',
    logoSrc: '/img/logonobg.png',
    socialImage: '/img/logo-kong.jpeg',
    alternateNames: ['Kong x The Jungle', 'Kong The Jungle', 'KONG X THE JUNGLE', 'Le Before Bordelais', 'Le Before'],
  },
}

export const SITE_BRAND = SITE_BRANDS[SITE_BRAND_VARIANT]

function isBeforeBordelais(variant: SiteBrandVariant) {
  return variant === 'beforeBordelais'
}

export const IS_BEFORE_BORDELAIS = isBeforeBordelais(SITE_BRAND_VARIANT)
