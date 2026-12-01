import { useEffect, useRef } from 'react'
import { MdLocationOn } from 'react-icons/md'
import { ThemedLogo } from '@/features/header/components/ThemedLogo'
import { VENUE_ADDRESS, VENUE_MAPS_URL } from '@/features/contact/constants/contact.constants'
import { SITE_BRAND } from '@/constants/siteBrand'
import { publicAssetUrl } from '@/lib/publicAssetUrl'

export function LandingHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
  }, [])

  return (
    <header
      className="landing-hero page-gutter relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden py-16 text-center sm:gap-5 sm:py-20"
      style={{ minHeight: 'calc(100svh - var(--site-header-h))' }}
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="fixed-layer -z-10 h-[100svh] object-cover"
      >
        <source src={publicAssetUrl('/img/hero-club-bg.mp4')} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-[5] bg-black/60" />

      {SITE_BRAND.logoSrc && (
        <ThemedLogo className="landing-hero-logo h-52 w-52 object-contain sm:h-72 sm:w-72 lg:-mb-10 lg:h-[32rem] lg:w-[32rem] xl:-mb-14 xl:h-[40rem] xl:w-[40rem] 2xl:-mb-24 2xl:h-[56rem] 2xl:w-[56rem]" />
      )}
      <h1
        className={`font-display font-display-black text-balance text-4xl leading-tight text-zinc-100 uppercase sm:text-5xl sm:leading-none lg:text-6xl xl:text-7xl 2xl:text-8xl ${
          SITE_BRAND.logoSrc ? 'lg:-mb-2 2xl:-mb-4' : 'max-w-[12ch]'
        }`}
      >
        {SITE_BRAND.name}
      </h1>
      <p className="mt-4 max-w-[46ch] text-base text-zinc-200 sm:mt-6 sm:text-lg lg:mt-8 lg:text-xl xl:max-w-none xl:text-2xl xl:text-nowrap 2xl:text-3xl">
        Un seul lieu, deux façons de le vivre.
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-4 sm:mt-4 lg:gap-6">
        <a
          href={VENUE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-xs text-zinc-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-zinc-100 hover:decoration-zinc-100 sm:text-sm lg:gap-2 lg:text-base xl:text-lg 2xl:text-xl"
        >
          <MdLocationOn
            className="shrink-0 transition-colors group-hover:text-current lg:size-5 xl:size-6 2xl:size-7"
            size={16}
            style={{ color: 'var(--theme-accent-bright)' }}
          />
          {VENUE_ADDRESS}
        </a>
      </div>
    </header>
  )
}
