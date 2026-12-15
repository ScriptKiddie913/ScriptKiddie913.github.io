'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import { MetalFx, useMetalBend } from 'metal-fx'

const LIVE_DEPLOYMENTS = [
  {
    name: 'Chakravyu',
    subtitle: 'Multi-agent ransomware detection & automated endpoint containment',
    url: 'https://chakravyu.sotanikai.in/',
    host: 'chakravyu.sotanikai.in',
  },
  {
    name: 'AiBrain',
    subtitle: 'Persistent cognitive memory, ontology graph & agent coordination',
    url: 'https://aibrain.disavowed913.in/',
    host: 'aibrain.disavowed913.in',
  },
  {
    name: 'SoTaNik_AI Security Labs',
    subtitle: 'Isolated exploit research & adversarial simulation range',
    url: 'https://labs.sotanikai.in',
    host: 'labs.sotanikai.in',
  },
]

export default function HeroSection() {
  const fieldCanvasRef = useRef<HTMLCanvasElement>(null)
  const heroSectionRef = useRef<HTMLElement>(null)
  const primaryCtaRef = useRef<HTMLDivElement>(null)
  const secondaryCtaRef = useRef<HTMLAnchorElement>(null)

  useMetalBend(primaryCtaRef)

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

    const gap = 32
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
      ctx.fillStyle = 'rgba(236, 229, 219, 0.28)'

      for (const p of points) {
        const dx = p.x - mx
        const dy = p.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < radius * radius && d2 > 0.01) {
          const d = Math.sqrt(d2)
          const force = (1 - d / radius) * 3.0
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
        ctx.globalAlpha = 0.4 + lift * 0.5
        ctx.fillRect(p.x - 0.8, p.y - 0.8, 1.5 + lift * 1.1, 1.5 + lift * 1.1)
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

  return (
    <section
      id="top"
      ref={heroSectionRef}
      className="relative min-h-[94svh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden isolate"
    >
      <canvas
        ref={fieldCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full -z-20 pointer-events-none"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 55% 45%, #000 20%, transparent 80%)',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 55% 45%, #000 20%, transparent 80%)',
        }}
      />

      <div className="max-w-[1220px] mx-auto px-5 sm:px-7 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-muted mb-6">
              <span className="w-7 h-px bg-ember" />
              <span>Sagnik Saha · disavowed913 · Kolkata, India</span>
            </div>

            <h1 className="font-medium text-[clamp(38px,4.9vw,70px)] leading-[1.03] tracking-[-0.035em] text-bone">
              Offensive security &amp; autonomous agents,{' '}
              <em className="font-serif italic font-normal text-ember tracking-[-0.01em]">
                grounded in ontology.
              </em>
            </h1>

            <p className="mt-6 max-w-[590px] text-[17.5px] leading-[1.65] text-muted">
              Cybersecurity researcher, AI systems engineer, and founder of{' '}
              <strong className="text-bone font-medium">SoTaNik_AI</strong>. Building local-first
              defense agents, causal memory ontologies, and adversarial tooling — backed by a{' '}
              <strong className="text-bone font-medium">confirmed P1 disclosure to NASA</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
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
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-[12px] font-medium text-[15px] frosted-subtle text-bone hover:border-bone/30 transition-colors"
              >
                Explore systems
              </a>

              <a
                href="https://sotanikai.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[12px] font-medium text-[15px] frosted-subtle text-bone hover:border-bone/30 transition-colors"
              >
                <span>SoTaNik_AI</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-6 border-t border-bone/[0.08]">
              <div>
                <div className="font-sans font-medium text-2xl sm:text-3xl tracking-tight text-bone">
                  7
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-dim mt-1">
                  Core systems
                </div>
              </div>
              <div>
                <div className="font-sans font-medium text-2xl sm:text-3xl tracking-tight text-bone">
                  13
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-dim mt-1">
                  Credentials
                </div>
              </div>
              <div>
                <div className="font-sans font-medium text-2xl sm:text-3xl tracking-tight text-ember">
                  P1
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-dim mt-1">
                  NASA finding
                </div>
              </div>
              <div>
                <div className="font-sans font-medium text-2xl sm:text-3xl tracking-tight text-bone">
                  8.95
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-dim mt-1">
                  B.Tech CGPA
                </div>
              </div>
            </div>
          </div>

          <BorderBeam
            size="md"
            colorVariant="sunset"
            theme="dark"
            borderRadius={22}
            strength={0.55}
            duration={4.5}
          >
            <div className="frosted-panel rounded-[22px] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-bone/[0.08]">
                <div className="flex items-center gap-3.5">
                  <Image
                    src="/logo.png"
                    alt="SoTaNik_AI emblem"
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-xl object-cover object-top border border-bone/20"
                  />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember">
                      Live Deployments
                    </div>
                    <div className="font-medium text-base text-bone">
                      SoTaNik_AI Ecosystem
                    </div>
                  </div>
                </div>
                <ThinkingOrb
                  state="searching"
                  size={32}
                  theme="dark"
                  color="#e07b39"
                  aria-label="Active systems indicator"
                />
              </div>

              <div className="divide-y divide-bone/[0.08] mt-2">
                {LIVE_DEPLOYMENTS.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 py-4 first:pt-3 last:pb-1 hover:pl-1.5 transition-all"
                  >
                    <div>
                      <div className="font-medium text-[15.5px] text-bone group-hover:text-ember transition-colors">
                        {site.name}
                      </div>
                      <p className="text-[13px] text-muted mt-0.5 leading-snug">
                        {site.subtitle}
                      </p>
                      <span className="inline-block font-mono text-[11.5px] text-dim mt-1.5 group-hover:text-bone transition-colors">
                        {site.host}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-dim group-hover:text-ember shrink-0 mt-1 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </BorderBeam>
        </div>
      </div>
    </section>
  )
}
