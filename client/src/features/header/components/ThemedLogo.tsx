import {
  LOGO_VARIANT_SRC,
  LOGO_VARIANT_TINT,
  LOGO_VARIANT_GRADIENT,
  useLogoVariantStore,
} from '../store/logoVariantStore'
import { SITE_BRAND } from '@/constants/siteBrand'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface ThemedLogoProps {
  className?: string
}

export function ThemedLogo({ className }: ThemedLogoProps) {
  const variant = useLogoVariantStore((state) => state.variant)
  const logoPath = SITE_BRAND.logoSrc && (variant === 'gold' ? SITE_BRAND.logoSrc : LOGO_VARIANT_SRC[variant])
  const logoSrc = logoPath ? publicAssetUrl(logoPath) : null
  const tint = LOGO_VARIANT_TINT[variant]
  const gradient = LOGO_VARIANT_GRADIENT[variant]

  if (!logoSrc) return null

  if (tint || gradient) {
    return (
      <span
        aria-hidden="true"
        className={`${className ?? ''} ${gradient ? 'animate-logo-wave' : ''}`}
        style={{
          display: 'inline-block',
          background: gradient ?? tint,
          WebkitMaskImage: `url(${logoSrc})`,
          maskImage: `url(${logoSrc})`,
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
    )
  }

  return <img src={logoSrc} alt="" aria-hidden="true" className={className} />
}
