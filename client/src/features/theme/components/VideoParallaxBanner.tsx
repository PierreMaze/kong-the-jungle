import { memo, useEffect, useRef, useState } from 'react'
import { VIP_PHONE_NUMBER_PLACEHOLDER } from '@/features/carre-vip/constants/vip.constants'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface VideoParallaxBannerProps {
  videoSrc: string
  tagline: string
}

function VideoParallaxBannerBase({ videoSrc, tagline }: VideoParallaxBannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)
  // La vidéo (17-28 Mo) ne commence à charger que lorsque la section approche du viewport, pas dès
  // le montage de la page — évite de télécharger une vidéo jamais vue si l'utilisateur ne scrolle
  // pas jusqu'ici, tout en la préchargeant assez tôt pour qu'elle soit prête à la lecture.
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100% 0px' }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoad) return
    video.muted = true
    video.play().catch(() => {})
  }, [shouldLoad])

  useEffect(() => {
    const section = sectionRef.current
    const clipWindow = windowRef.current
    if (!section || !clipWindow) return

    // La vidéo est fixe et couvre tout l'écran en permanence (comme l'image du Hero) ; seul le
    // `clip-path` bouge, recalculé à chaque frame de scroll à partir de la position de la section
    // à l'écran — c'est ce qui donne l'impression qu'on « découvre » une vidéo immobile à travers
    // une fenêtre verticale, plutôt que la vidéo elle-même qui défile.
    let ticking = false

    const updateClip = () => {
      ticking = false
      const rect = section.getBoundingClientRect()
      // `inset-0` cale le calque sur le viewport, barre de défilement comprise, alors que le
      // contenu s'arrête à la largeur du document : la vidéo débordait donc sur la droite.
      const docWidth = document.documentElement.clientWidth
      clipWindow.style.width = `${docWidth}px`

      const viewportH = clipWindow.getBoundingClientRect().height || window.innerHeight

      // En dehors de l'écran (avant ou après) : fenêtre nulle, rien à découper à calculer.
      if (rect.bottom <= 0 || rect.top >= viewportH) {
        clipWindow.style.clipPath = 'inset(0 0 100% 0)'
        return
      }

      const top = Math.max(rect.top, 0)
      const bottom = Math.min(rect.bottom, viewportH)
      const insetTop = (top / viewportH) * 100
      const insetBottom = 100 - (bottom / viewportH) * 100

      // Clip horizontal aligné sur la section : sans lui, les `0` latéraux laissaient passer
      // toute la largeur du calque par-dessus les sections voisines.
      const insetLeft = Math.max(rect.left, 0)
      const insetRight = Math.max(docWidth - rect.right, 0)

      clipWindow.style.clipPath = `inset(${insetTop}% ${insetRight}px ${insetBottom}% ${insetLeft}px)`
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(updateClip)
    }

    updateClip()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    // Hauteur de la section = bande révélée à l'écran (50svh) ; c'est cette hauteur, combinée à sa
    // position dans le flux, qui pilote le clip-path de la vidéo fixe ci-dessous.
    <div ref={sectionRef} className="relative h-[50svh] w-full overflow-hidden" style={{ backgroundColor: 'var(--theme-ground)' }}>
      {/* z-0 (pas de z-index négatif) : le fond opaque de la section ci-dessus, dans le flux normal,
          recouvre systématiquement le calque fixe du Hero (z:-10) partout hors de la fenêtre de
          clip — sans ce fond, un scroll rapide laissait passer un instant transparent où le fond du
          Hero, toujours fixed derrière, apparaissait par transparence avant que la section suivante
          ne défile par-dessus. */}
      <div ref={windowRef} className="fixed inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload={shouldLoad ? 'auto' : 'none'}
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          {shouldLoad && <source src={publicAssetUrl(videoSrc)} type="video/mp4" />}
        </video>
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="page-gutter relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 text-center">
        <p className="font-display relative max-w-[32ch] text-2xl text-balance text-zinc-100 sm:text-3xl lg:max-w-[38ch] lg:text-4xl xl:max-w-[42ch] xl:text-5xl 2xl:max-w-none 2xl:text-7xl 2xl:text-nowrap">
          {tagline}
        </p>
        <a
          href={`tel:${VIP_PHONE_NUMBER_PLACEHOLDER}`}
          aria-label="Appeler pour réserver un carré"
          className="relative inline-block shrink-0 rounded-md px-6 py-3 text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:text-sm"
          style={{ backgroundColor: 'var(--theme-accent-bright)' }}
        >
          Réserver un carré
        </a>
      </div>
    </div>
  )
}

export const VideoParallaxBanner = memo(VideoParallaxBannerBase)
