import { memo, useEffect, useRef } from 'react'

interface VideoParallaxBannerProps {
  videoSrc: string
  tagline: string
}

function VideoParallaxBannerBase({ videoSrc, tagline }: VideoParallaxBannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
  }, [])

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
      const viewportH = window.innerHeight

      // En dehors de l'écran (avant ou après) : fenêtre nulle, rien à découper à calculer.
      if (rect.bottom <= 0 || rect.top >= viewportH) {
        clipWindow.style.clipPath = 'inset(0 0 100% 0)'
        return
      }

      const top = Math.max(rect.top, 0)
      const bottom = Math.min(rect.bottom, viewportH)
      const insetTop = (top / viewportH) * 100
      const insetBottom = 100 - (bottom / viewportH) * 100

      clipWindow.style.clipPath = `inset(${insetTop}% 0 ${insetBottom}% 0)`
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
    // position dans le flux, qui pilote le clip-path de la vidéo fixe ci-dessous. Pas de fond ici :
    // le composant reste transparent en dehors de la fenêtre de clip, pour laisser voir la vidéo.
    <div ref={sectionRef} className="relative h-[50svh] w-full">
      {/* z-0 (pas de z-index négatif) : les sections voisines, dans le flux normal juste au-dessus
          dans le DOM, ont leur propre fond opaque et recouvrent naturellement cette vidéo fixe dès
          qu'elles défilent par-dessus — un z-index négatif la ferait passer sous le fond de <body>
          et elle ne serait jamais visible. */}
      <div ref={windowRef} className="fixed inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="h-full w-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <p className="page-gutter relative font-display max-w-[32ch] text-center text-2xl text-balance text-zinc-100 sm:text-3xl lg:max-w-[38ch] lg:text-4xl xl:max-w-[42ch] xl:text-5xl 2xl:max-w-none 2xl:text-nowrap 2xl:text-7xl">
          {tagline}
        </p>
      </div>
    </div>
  )
}

export const VideoParallaxBanner = memo(VideoParallaxBannerBase)
