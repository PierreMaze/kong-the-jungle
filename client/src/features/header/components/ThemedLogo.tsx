import {
  LOGO_VARIANT_SRC,
  LOGO_VARIANT_TINT,
  LOGO_VARIANT_WAVE_GRADIENT,
  useLogoVariantStore,
} from '../store/logoVariantStore'

interface ThemedLogoProps {
  className?: string
}

export function ThemedLogo({ className }: ThemedLogoProps) {
  const variant = useLogoVariantStore((state) => state.variant)
  const logoSrc = LOGO_VARIANT_SRC[variant]
  const tint = LOGO_VARIANT_TINT[variant]
  const isWave = variant === 'wave'

  if (tint || isWave) {
    return (
      <span
        aria-hidden="true"
        className={`${className ?? ''} ${isWave ? 'animate-logo-wave' : ''}`}
        style={{
          display: 'inline-block',
          background: isWave ? LOGO_VARIANT_WAVE_GRADIENT : tint,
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
