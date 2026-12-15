'use client'

import { MARQUEE_TOOLS } from '../data/portfolio'

export default function TechMarquee() {
  const items = [...MARQUEE_TOOLS, ...MARQUEE_TOOLS]

  return (
    <div
      className="marquee border-y border-bone/[0.08] overflow-hidden py-5"
      aria-hidden="true"
      style={{
        WebkitMaskImage:
          'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
      }}
    >
      <div className="marquee-track">
        {items.map((tool, index) => (
          <span
            key={`${tool}-${index}`}
            className="font-mono text-[13px] font-medium tracking-[0.06em] uppercase text-dim whitespace-nowrap inline-flex items-center gap-12"
          >
            {tool}
            <span className="w-1 h-1 rounded-full bg-bone/[0.16]" />
          </span>
        ))}
      </div>
    </div>
  )
}
