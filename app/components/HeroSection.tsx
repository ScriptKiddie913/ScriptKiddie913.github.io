'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { ThinkingOrb, type OrbState } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import { MetalFx, useMetalBend } from 'metal-fx'
import { CONSOLE_STEPS } from '../data/portfolio'

function RollingNumber({ value, suffix = '' }: { value: string; suffix?: string }) {
  const [triggered, setTriggered] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setTriggered(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="flex font-sans font-medium text-[32px] sm:text-[40px] leading-none tracking-[-0.03em] tabular-nums text-bone"
    >
      {value.split('').map((digit, index) => (
        <span key={`${digit}-${index}`} className="inline-block h-[1em] overflow-hidden">
          <span
            className="flex flex-col transition-transform duration-[1400ms] ease-editorial"
            style={{
              transitionDelay: `${index * 90}ms`,
              transform: triggered ? `translateY(-${Number(digit)}em)` : 'translateY(0)',
            }}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} className="h-[1em] leading-none block">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
      {suffix && <span>{suffix}</span>}
    </div>
  )
}

export default function HeroSection() {
  const fieldCanvasRef = useRef<HTMLCanvasElement>(null)
  const heroSectionRef = useRef<HTMLElement>(null)
  const consoleRef = useRef<HTMLElement>(null)
  const primaryCtaRef = useRef<HTMLDivElement>(null)
  const secondaryCtaRef = useRef<HTMLAnchorElement>(null)

  useMetalBend(primaryCtaRef)

  const [activeStep, setActiveStep] = useState(0)
  const [completedAll, setCompletedAll] = useState(false)
  const [consoleVisible, setConsoleVisible] = useState(true)

  useEffect(() => {
    const canvas = fieldCanvasRef.current
    const host = heroSectionRef.current
    if (!canvas || !host) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let points: { ox: number; oy: number; x: number; y: number; vx: number; vy: number }[] = []
    let mx = -999
    let my = -999
    let visible = true
    let raf = 0

    const gap = 30
    const radius = 120

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      points = []
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          points.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
        }
      }
    }

    const draw = () => {
      raf = 0
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(236, 229, 219, 0.34)'

      for (const p of points) {
        const dx = p.x - mx
        const dy = p.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < radius * radius && d2 > 0.01) {
          const d = Math.sqrt(d2)
          const force = (1 - d / radius) * 3.2
          p.vx += (dx / d) * force
          p.vy += (dy / d) * force
        }
        p.vx += (p.ox - p.x) * 0.06
        p.vy += (p.oy - p.y) * 0.06
        p.vx *= 0.8
        p.vy *= 0.8
        p.x += p.vx
        p.y += p.vy

        const lift = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 18)
        ctx.globalAlpha = 0.5 + lift * 0.5
        ctx.fillRect(p.x - 0.8, p.y - 0.8, 1.6 + lift * 1.2, 1.6 + lift * 1.2)
      }
      ctx.globalAlpha = 1

      if (visible && !document.hidden) {
        raf = requestAnimationFrame(draw)
      }
    }

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const onResize = () => {
      resize()
      kick()
    }
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mx = e.clientX - rect.left
      my = e.clientY - rect.top
    }
    const onPointerLeave = () => {
      mx = -999
      my = -999
    }

    resize()
    kick()

    window.addEventListener('resize', onResize)
    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', kick)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) kick()
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', kick)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    const el = consoleRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setConsoleVisible(entry.isIntersecting),
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(CONSOLE_STEPS.length)
      setCompletedAll(true)
      return
    }
    if (!consoleVisible) return

    const delay = completedAll ? 3000 : 2200
    const timer = setTimeout(() => {
      if (completedAll) {
        setCompletedAll(false)
        setActiveStep(0)
      } else if (activeStep >= CONSOLE_STEPS.length - 1) {
        setCompletedAll(true)
        setActiveStep(CONSOLE_STEPS.length)
      } else {
        setActiveStep((prev) => prev + 1)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [activeStep, completedAll, consoleVisible])

  const currentOrbState: OrbState = completedAll
    ? 'breathing'
    : CONSOLE_STEPS[Math.min(activeStep, CONSOLE_STEPS.length - 1)].orbState
  const currentStatusText = completedAll
    ? 'Endpoint secured — ontology updated'
    : CONSOLE_STEPS[Math.min(activeStep, CONSOLE_STEPS.length - 1)].statusText

  return (
    <section
      id="top"
      ref={heroSectionRef}
      className="relative min-h-[100svh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 overflow-hidden isolate"
    >
      <canvas
        ref={fieldCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full -z-20 pointer-events-none"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 62% 45%, #000 20%, transparent 78%)',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 62% 45%, #000 20%, transparent 78%)',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute -right-[14%] lg:-right-[3%] top-[46%] -translate-y-1/2 -z-10 opacity-35 lg:opacity-45 pointer-events-none"
      >
        <ThinkingOrb
          state="searching"
          size={64}
          theme="dark"
          color="#e8643a"
          dots={2.2}
          dotSize={1.8}
          style={{ width: 480, height: 480 }}
        />
      </div>

      <div className="max-w-[1180px] mx-auto px-5 sm:px-7 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-muted mb-7">
              <span className="w-7 h-px bg-ember" />
              <span>Sagnik Saha · disavowed913 · Kolkata, India</span>
            </div>

            <h1 className="font-medium text-[clamp(38px,5.1vw,72px)] leading-[1.03] tracking-[-0.035em] text-bone">
              Offensive security &amp; autonomous agents,{' '}
              <em className="font-serif italic font-normal text-ember tracking-[-0.01em]">
                grounded in ontology.
              </em>
            </h1>

            <p className="mt-7 max-w-[580px] text-[18px] leading-[1.65] text-muted">
              Cybersecurity researcher, AI systems engineer, and founder of{' '}
              <strong className="text-bone font-medium">SoTaNik_AI</strong>. Architecting
              local-first defense agents, causal memory ontologies, and adversarial tooling —
              backed by a{' '}
              <strong className="text-bone font-medium">confirmed P1 disclosure to NASA</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-9">
              <MetalFx
                ref={primaryCtaRef}
                preset="silver"
                theme="dark"
                strength={0.75}
                innerShadow
                disableGlow
                reflectionTargets={[secondaryCtaRef]}
              >
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-[12px] font-medium text-[15px] text-bone hover:text-white transition-colors"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="w-4 h-4 text-ember" />
                </a>
              </MetalFx>

              <a
                ref={secondaryCtaRef}
                href="#work"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-[12px] font-medium text-[15px] border border-bone/[0.16] text-bone hover:border-bone/40 hover:bg-bone/[0.04] transition-colors"
              >
                Explore systems
              </a>

              <a
                href="https://sotanikai.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[12px] font-medium text-[15px] border border-bone/[0.16] text-bone hover:border-bone/40 hover:bg-bone/[0.04] transition-colors"
              >
                <span>SoTaNik_AI</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-8 sm:gap-11 mt-14 pt-7 border-t border-bone/[0.08]">
              <div>
                <RollingNumber value="7" />
                <span className="block mt-2 font-mono text-xs font-medium text-dim tracking-[0.06em] uppercase">
                  Security &amp; AI systems
                </span>
              </div>
              <div>
                <RollingNumber value="13" />
                <span className="block mt-2 font-mono text-xs font-medium text-dim tracking-[0.06em] uppercase">
                  Verified credentials
                </span>
              </div>
              <div>
                <div className="font-sans font-medium text-[32px] sm:text-[40px] leading-none tracking-[-0.03em] text-ember">
                  P1
                </div>
                <span className="block mt-2 font-mono text-xs font-medium text-dim tracking-[0.06em] uppercase">
                  NASA disclosure
                </span>
              </div>
            </div>
          </div>

          <BorderBeam
            size="md"
            colorVariant="sunset"
            theme="dark"
            borderRadius={20}
            strength={0.6}
            duration={4.2}
          >
            <aside
              ref={consoleRef}
              aria-label="Chakravyu and AiBrain pipeline"
              className="relative rounded-[20px] border border-bone/[0.16] bg-gradient-to-b from-surface-2/90 to-obsidian-elevated/95 backdrop-blur-lg shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="flex items-center gap-3.5 px-4 py-4 border-b border-bone/[0.08]">
                <ThinkingOrb
                  state={currentOrbState}
                  size={32}
                  theme="dark"
                  color="#e8643a"
                  aria-label="Pipeline orb indicator"
                />
                <div className="flex-1 min-w-0">
                  <b className="block font-medium text-[15px] tracking-tight text-bone">
                    chakravyu-core
                  </b>
                  <small
                    aria-live="polite"
                    className="block font-mono text-xs font-medium text-ember min-h-[17px]"
                  >
                    {currentStatusText}
                  </small>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-dim">
                  Autonomous
                </span>
              </div>

              <ol className="p-2.5 space-y-0.5">
                {CONSOLE_STEPS.map((step, index) => {
                  const isDone = completedAll || index < activeStep
                  const isActive = !completedAll && index === activeStep
                  return (
                    <li
                      key={step.title}
                      className={`grid grid-cols-[22px_1fr] gap-3 px-2.5 py-2.5 rounded-xl transition-all duration-500 ${
                        isActive
                          ? 'opacity-100 bg-bone/[0.04]'
                          : isDone
                          ? 'opacity-80'
                          : 'opacity-40'
                      }`}
                    >
                      <span
                        className={`w-[18px] h-[18px] mt-0.5 rounded-full border grid place-items-center transition-all duration-300 ${
                          isDone
                            ? 'bg-bone border-bone'
                            : isActive
                            ? 'border-ember bg-ember/15 step-ring-active'
                            : 'border-bone/[0.16]'
                        }`}
                      >
                        <Check
                          className={`w-2.5 h-2.5 stroke-[2.6] text-[#15110e] transition-all duration-300 ${
                            isDone ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                          }`}
                        />
                      </span>
                      <div>
                        <h4 className="font-medium text-[14.5px] tracking-tight text-bone">
                          {step.title}
                        </h4>
                        <p className="font-mono text-[12.5px] leading-snug text-muted mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>

              <div className="flex justify-between gap-3 px-4 py-3 border-t border-bone/[0.08] font-mono text-[11.5px] text-dim">
                <span>ontology + containment</span>
                <span>no human in loop</span>
              </div>
            </aside>
          </BorderBeam>
        </div>
      </div>
    </section>
  )
}
