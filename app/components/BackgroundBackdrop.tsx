'use client'

import { useEffect, useState } from 'react'
import { ImageGeneration, setFrameRate, setMaxDpr } from 'img-fx'

const WARM_PALETTE = [
  '#090807',
  '#19120d',
  '#3b2112',
  '#6c3a1d',
  '#a65c2d',
  '#d9a04e',
  '#1c1510',
]

export default function BackgroundBackdrop() {
  const [useInteractiveFx, setUseInteractiveFx] = useState(false)
  const [mobileUnblurred, setMobileUnblurred] = useState(false)

  useEffect(() => {
    setMaxDpr(1)
    setFrameRate(8)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopMedia = window.matchMedia('(min-width: 768px)')

    const syncMode = () => {
      setUseInteractiveFx(!reducedMotion && desktopMedia.matches)
    }

    syncMode()
    desktopMedia.addEventListener('change', syncMode)

    const blurTimer = setTimeout(() => setMobileUnblurred(true), 80)

    return () => {
      clearTimeout(blurTimer)
      desktopMedia.removeEventListener('change', syncMode)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-[100dvh] z-0 overflow-hidden pointer-events-none bg-obsidian"
    >
      {useInteractiveFx ? (
        <div className="w-full h-full opacity-60">
          <ImageGeneration
            preset="sweep-gradient"
            theme="dark"
            images={['/bg-wolf-1.jpg', '/bg-wolf-2.jpg']}
            cardBg="#090807"
            colors={WARM_PALETTE}
            strength={0.55}
            pixelScale={2}
            autoReveal
            revealInitialDelay={0.15}
            revealDelayRange={[2, 3]}
            revealHoldMs={12000}
            revealFadeOutMs={900}
            className="w-full h-full"
            style={{ width: '100%', height: '100%' }}
          >
            <div className="w-full h-full" />
          </ImageGeneration>
        </div>
      ) : (
        <img
          src="/bg-wolf-1.jpg"
          alt=""
          className={`w-full h-full object-cover object-[72%_center] transition-all duration-1000 ease-out ${
            mobileUnblurred ? 'blur-0 scale-100 opacity-50' : 'blur-xl scale-105 opacity-25'
          }`}
        />
      )}

      {/* Atmospheric contrast scrim so typography and frosted glass stay legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(9,8,7,0.88) 0%, rgba(9,8,7,0.62) 48%, rgba(9,8,7,0.38) 100%), linear-gradient(180deg, rgba(9,8,7,0.55) 0%, rgba(9,8,7,0.35) 45%, rgba(9,8,7,0.86) 100%)',
        }}
      />
    </div>
  )
}
