import { useEffect, useRef } from 'react'
import { ThemedLogo } from '@/features/header/components/ThemedLogo'

export function LandingHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
  }, [])

  return (
    <header className="landing-hero page-gutter relative flex min-h-[100svh] w-full flex-col items-center justify-center gap-4 overflow-hidden py-16 text-center sm:gap-5 sm:py-20">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="fixed inset-0 -z-10 h-[100svh] w-full object-cover"
      >
        <source src="/img/hero-club-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-[5] bg-black/60" />

      <ThemedLogo className="landing-hero-logo h-52 w-52 object-contain sm:h-72 sm:w-72 lg:-mb-10 lg:h-[32rem] lg:w-[32rem] xl:-mb-14 xl:h-[40rem] xl:w-[40rem] 2xl:-mb-24 2xl:h-[56rem] 2xl:w-[56rem]" />
      <h1 className="font-display text-4xl leading-tight text-zinc-100 sm:text-5xl sm:leading-none lg:-mb-2 lg:text-6xl xl:text-7xl 2xl:-mb-4 2xl:text-8xl">
        <span className="flex flex-col sm:hidden">
          <span>Kong</span>
          <span>×</span>
          <span>The Jungle</span>
        </span>
        <span className="hidden sm:inline">Kong × The Jungle</span>
      </h1>
      <p className="mt-4 max-w-[46ch] text-sm text-zinc-400 sm:mt-6 sm:text-base lg:mt-8 lg:text-lg xl:max-w-none xl:text-nowrap xl:text-xl">
        Un seul repaire, deux façons de le vivre. Choisissez votre soirée.
      </p>
    </header>
  )
}
