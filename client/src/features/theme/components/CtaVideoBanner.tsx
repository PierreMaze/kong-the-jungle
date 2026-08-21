import { memo, useEffect, useRef, type ReactNode } from 'react'

interface CtaVideoBannerProps {
  videoSrc: string
  eyebrow: string
  title: string
  ctaLabel: string
  ctaHref: string
  children?: ReactNode
}

function CtaVideoBannerBase({ videoSrc, eyebrow, title, ctaLabel, ctaHref, children }: CtaVideoBannerProps) {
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

    // Même principe que VideoParallaxBanner : la vidéo est fixe et couvre tout l'écran en
    // permanence, seul le `clip-path` bouge au scroll pour ne révéler que la bande correspondant
    // à cette section — sensation de parallax identique au Hero, mais confinée à la section CTA.
    let ticking = false

    const updateClip = () => {
      ticking = false
      const rect = section.getBoundingClientRect()
      const viewportH = window.innerHeight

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
    <div ref={sectionRef} className="relative h-[70svh] w-full">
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
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="page-gutter relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 text-center">
        <p
          className="text-xs font-semibold tracking-[0.3em] uppercase sm:text-sm lg:text-base"
          style={{ color: 'var(--theme-accent)' }}
        >
          {eyebrow}
        </p>
        <h2 className="font-display max-w-[20ch] text-4xl text-balance text-zinc-100 uppercase sm:text-5xl lg:text-6xl 2xl:text-7xl">
          {title}
        </h2>
        {children}
        <a
          href={ctaHref}
          className="mt-2 inline-block shrink-0 rounded-md px-8 py-4 text-xs font-bold tracking-[0.16em] text-black uppercase transition-opacity hover:opacity-90 sm:px-9 sm:py-4.5 sm:text-sm lg:px-11 lg:py-5 lg:text-base"
          style={{ backgroundColor: 'var(--theme-accent-bright)' }}
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  )
}

export const CtaVideoBanner = memo(CtaVideoBannerBase)
