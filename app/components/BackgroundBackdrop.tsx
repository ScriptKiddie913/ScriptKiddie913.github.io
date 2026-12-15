'use client'

import { useEffect, useState } from 'react'

export default function BackgroundBackdrop() {
  const [unblurred, setUnblurred] = useState(false)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setUnblurred(true)
      setSettled(true)
      return
    }

    const startTimer = setTimeout(() => setUnblurred(true), 60)
    const settleTimer = setTimeout(() => setSettled(true), 1050)

    return () => {
      clearTimeout(startTimer)
      clearTimeout(settleTimer)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-[100dvh] z-0 overflow-hidden pointer-events-none bg-obsidian"
    >
      <img
        src="/bg-wolf-1.jpg"
        alt=""
        decoding="async"
        className={`w-full h-full object-cover object-[72%_center] md:object-center transition-[opacity,transform,filter] duration-1000 ease-out ${
          unblurred ? 'opacity-55 scale-100' : 'opacity-20 scale-[1.03]'
        }`}
        style={{
          filter: settled ? 'none' : unblurred ? 'blur(0px)' : 'blur(14px)',
        }}
      />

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
