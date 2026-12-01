import { memo } from 'react'
import { EXPERIENCE_HIGHLIGHT_CONTENT } from '../constants/experience-highlight.data'
import type { GalleryPhoto } from '@/features/galerie/constants/gallery.data'
import type { Theme } from '@/features/theme/constants/theme.constants'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface ExperienceHighlightProps {
  theme: Theme
  photos: GalleryPhoto[]
  index: number
}

const SECTION_TONES = ['var(--section-tone-1)', 'var(--section-tone-2)', 'var(--section-tone-3)']

function ExperienceHighlightBase({ theme, photos, index }: ExperienceHighlightProps) {
  const content = EXPERIENCE_HIGHLIGHT_CONTENT[theme]
  const backgroundColor = SECTION_TONES[index % SECTION_TONES.length]
  const [firstPhoto, secondPhoto] = photos
  const mosaicPhotos = firstPhoto && secondPhoto ? [firstPhoto, secondPhoto, firstPhoto] : []

  return (
    <section
      id="experience"
      className="page-gutter relative w-full py-16 sm:py-20 lg:py-24 2xl:py-28"
      style={{ backgroundColor }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-12">
          <h2 className="font-display max-w-[16ch] min-w-0 text-4xl leading-[0.98] text-balance text-zinc-100 sm:text-5xl lg:text-6xl 2xl:text-7xl">
            {content.title}
          </h2>
          {/* `shrink-0` + `max-w-[40ch]` débordait en tablette : le bloc ne pouvait pas se réduire
              sous la largeur disponible. `min-w-0` + shrink par défaut le laisse s'adapter. */}
          <div className="flex w-full max-w-[40ch] min-w-0 flex-col items-start gap-4 sm:items-end sm:text-right">
            <p className="text-sm text-zinc-400 sm:text-base lg:text-lg">{content.intro}</p>
            <span
              className="inline-flex items-center self-start rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase backdrop-blur-sm sm:self-end sm:text-xs"
              style={{
                borderColor: 'var(--theme-accent)',
                color: 'var(--theme-accent-bright)',
                backgroundColor: 'color-mix(in srgb, var(--theme-accent) 14%, transparent)',
              }}
            >
              {content.badge}
            </span>
          </div>
        </div>

        {mosaicPhotos.length > 0 && (
          <div className="mt-10 flex flex-col gap-3 sm:mt-14 sm:flex-row sm:items-end sm:gap-4">
            {mosaicPhotos.map((photo, photoIndex) => (
              <img
                key={`${photo.src}-${photoIndex}`}
                src={publicAssetUrl(photo.src)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className={
                  photoIndex === 0
                    ? 'aspect-[4/5] w-full rounded-sm object-cover sm:aspect-auto sm:h-[560px] sm:w-[42%]'
                    : 'aspect-[4/5] w-full rounded-sm object-cover sm:h-[420px] sm:w-[29%]'
                }
                style={photoIndex === 2 ? { objectPosition: 'top' } : undefined}
              />
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 sm:mt-14 sm:flex-row sm:gap-12 sm:pt-10">
          <p className="text-sm text-zinc-400 sm:flex-1 sm:text-base lg:text-lg">
            <span className="font-semibold text-zinc-100">{content.paragraphLead}</span>
            {content.paragraphLeadRest}
          </p>
          <p className="text-sm text-zinc-400 sm:flex-1 sm:text-base lg:text-lg">{content.paragraphSecondary}</p>
        </div>
      </div>
    </section>
  )
}

export const ExperienceHighlight = memo(ExperienceHighlightBase)
