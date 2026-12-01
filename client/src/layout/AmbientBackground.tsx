import { THEME_HERO_IMAGE, type Theme } from '@/features/theme/constants/theme.constants'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface AmbientBackgroundProps {
  theme: Theme
}

/** Photo d'ambiance fixe, posée derrière toutes les sections sous le Hero — toujours visible, ne défile jamais. */
export function AmbientBackground({ theme }: AmbientBackgroundProps) {
  const imageSrc = THEME_HERO_IMAGE[theme]

  return (
    <div className="fixed-layer -z-20" aria-hidden="true">
      <img key={imageSrc} src={publicAssetUrl(imageSrc)} alt="" className="h-full w-full object-cover" />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'color-mix(in srgb, var(--theme-ground) 65%, transparent)' }}
      />
    </div>
  )
}
