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
    <header className="page-gutter relative flex min-h-[100svh] w-full flex-col items-center justify-center gap-4 overflow-hidden py-20 text-center sm:gap-5">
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

      <ThemedLogo className="h-64 w-64 object-contain sm:h-80 sm:w-80 lg:-mb-16 lg:h-[48rem] lg:w-[48rem] 2xl:-mb-24 2xl:h-[56rem] 2xl:w-[56rem]" />
      <h1 className="font-display text-4xl leading-tight text-zinc-100 sm:text-6xl sm:leading-none lg:-mb-2 lg:text-7xl 2xl:-mb-4 2xl:text-8xl">
        <span className="flex flex-col sm:hidden">
          <span>Kong</span>
          <span>×</span>
          <span>The Jungle</span>
        </span>
        <span className="hidden sm:inline">Kong × The Jungle</span>
      </h1>
      <p className="mt-4 max-w-[46ch] text-sm text-zinc-400 sm:mt-6 sm:text-base lg:mt-8 lg:max-w-none lg:text-nowrap lg:text-xl">
        Un seul repaire, deux façons de le vivre. Choisissez votre soirée.
      </p>
    </header>
  )
}
