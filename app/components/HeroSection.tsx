'use client'

import { useRef } from 'react'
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
    subtitle: 'Persistent cognitive memory, knowledge graph & agent coordination',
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
  const primaryCtaRef = useRef<HTMLDivElement>(null)
  const secondaryCtaRef = useRef<HTMLAnchorElement>(null)

  useMetalBend(primaryCtaRef)

  return (
    <section
      id="top"
      className="relative min-h-[92svh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden isolate"
    >

      <div className="max-w-[1220px] mx-auto px-5 sm:px-7 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-10 items-center">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-muted mb-6">
              <span className="w-7 h-px bg-ember" />
              <span>Sagnik Saha · disavowed913</span>
            </div>

            <h1 className="font-medium text-[clamp(38px,4.9vw,70px)] leading-[1.03] tracking-[-0.035em] text-bone">
              Offensive security &amp; autonomous agents,{' '}
              <em className="font-serif italic font-normal text-ember tracking-[-0.01em]">
                built for resilience.
              </em>
            </h1>

            <p className="mt-6 max-w-[590px] text-[17.5px] leading-[1.65] text-muted">
              Cybersecurity researcher, AI systems engineer, and founder of{' '}
              <strong className="text-bone font-medium">SoTaNik_AI</strong>. Building local-first
              defense agents, causal memory graphs, and adversarial tooling — backed by a{' '}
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

            <div className="flex flex-wrap gap-10 mt-10 pt-6 border-t border-bone/[0.08]">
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
            </div>
          </div>

          <BorderBeam
            size="md"
            colorVariant="sunset"
            theme="dark"
            borderRadius={22}
            strength={0.55}
            duration={4.5}
            className="w-full max-w-full min-w-0"
          >
            <div className="frosted-panel rounded-[22px] p-5 sm:p-7 min-w-0">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-bone/[0.08]">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember">
                    Live Deployments
                  </div>
                  <div className="font-medium text-base text-bone mt-0.5">
                    SoTaNik_AI Ecosystem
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
