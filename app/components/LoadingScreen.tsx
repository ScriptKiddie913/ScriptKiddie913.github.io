'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ThinkingOrb, type OrbState } from 'thinking-orbs'
import { MetalText } from 'metal-fx'

const LOADING_PHASES: { state: OrbState; label: string }[] = [
  { state: 'connecting', label: 'Establishing session' },
  { state: 'searching', label: 'Loading modules' },
  { state: 'solving', label: 'Verifying workspace' },
  { state: 'working', label: 'Ready' },
]

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phaseIdx, setPhaseIdx] = useState(0)

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      const quick = setTimeout(onComplete, 180)
      return () => clearTimeout(quick)
    }

    const t1 = setTimeout(() => setPhaseIdx(1), 280)
    const t2 = setTimeout(() => setPhaseIdx(2), 560)
    const t3 = setTimeout(() => setPhaseIdx(3), 840)
    const done = setTimeout(onComplete, 1100)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(done)
    }
  }, [onComplete])

  const phase = LOADING_PHASES[phaseIdx]

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-obsidian flex items-center justify-center px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="relative flex items-center justify-center w-24 h-24 rounded-full border border-bone/10 bg-surface">
          <ThinkingOrb
            state={phase.state}
            size={64}
            theme="dark"
            color="#e8643a"
            aria-label={phase.label}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-center">
            <MetalText
              font="500 22px/1.2 Inter, sans-serif"
              color="#ece5db"
              theme="dark"
            >
              disavowed913
            </MetalText>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            {phase.label}
          </p>
        </div>

        <div className="w-40 h-px bg-bone/10 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-ember"
            initial={{ width: '15%' }}
            animate={{ width: `${((phaseIdx + 1) / LOADING_PHASES.length) * 100}%` }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
