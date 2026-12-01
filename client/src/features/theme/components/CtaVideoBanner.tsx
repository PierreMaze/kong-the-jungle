import { memo, useEffect, useRef, useState, type ReactNode } from 'react'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

interface CtaVideoBannerProps {
  videoSrc: string
  eyebrow?: string
  title: string
  ctaLabel: string
  ctaHref: string
  children?: ReactNode
}

function CtaVideoBannerBase({ videoSrc, eyebrow, title, ctaLabel, ctaHref, children }: CtaVideoBannerProps) {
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

    // Même principe que VideoParallaxBanner : la vidéo est fixe et couvre tout l'écran en
    // permanence, seul le `clip-path` bouge au scroll pour ne révéler que la bande correspondant
    // à cette section — sensation de parallax identique au Hero, mais confinée à la section CTA.
    let ticking = false

    const updateClip = () => {
      ticking = false
      const rect = section.getBoundingClientRect()
      // `inset-0` cale le calque sur le viewport, barre de défilement comprise, alors que le
      // contenu s'arrête à la largeur du document : la vidéo débordait donc sur la droite.
      const docWidth = document.documentElement.clientWidth
      clipWindow.style.width = `${docWidth}px`

      const viewportH = clipWindow.getBoundingClientRect().height || window.innerHeight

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
    // Fond opaque dans le flux normal : recouvre systématiquement le calque fixe du Hero (z:-10)
    // hors de la fenêtre de clip — sans lui, un scroll rapide laissait passer un instant transparent
    // où le fond du Hero, toujours fixed derrière, apparaissait par transparence.
    <div
      ref={sectionRef}
      className="relative h-[70svh] w-full overflow-hidden"
      style={{ backgroundColor: 'var(--theme-ground)' }}
    >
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
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="page-gutter relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 text-center">
        {eyebrow && (
          <p
            className="text-xs font-semibold tracking-[0.3em] uppercase sm:text-sm lg:text-base"
            style={{ color: 'var(--theme-accent)' }}
          >
            {eyebrow}
          </p>
        )}
        <h2 className="font-display max-w-[20ch] text-4xl text-balance text-zinc-100 uppercase sm:text-5xl lg:text-6xl 2xl:text-7xl">
          {title}
        </h2>
        {children}
        <a
          href={ctaHref}
          className="mt-2 inline-block shrink-0 rounded-md px-6 py-3 text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:text-sm"
          style={{ backgroundColor: 'var(--theme-accent-bright)' }}
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  )
}

export const CtaVideoBanner = memo(CtaVideoBannerBase)
