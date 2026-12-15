'use client'

import { MARQUEE_TOOLS } from '../data/portfolio'

export default function TechMarquee() {
  const half = [...MARQUEE_TOOLS, ...MARQUEE_TOOLS, ...MARQUEE_TOOLS]
  const items = [...half, ...half]

  return (
    <div
      className="marquee border-y border-bone/[0.08] overflow-hidden py-5"
      aria-label="Organizations and bug bounty targets"
      style={{
        WebkitMaskImage:
          'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
      }}
    >
      <div className="marquee-track">
        {items.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="font-mono text-[13px] font-medium tracking-[0.08em] uppercase text-muted whitespace-nowrap inline-flex items-center gap-12"
          >
            {name}
            <span className="w-1 h-1 rounded-full bg-bone/[0.2]" />
          </span>
        ))}
      </div>
    </div>
  )
}
