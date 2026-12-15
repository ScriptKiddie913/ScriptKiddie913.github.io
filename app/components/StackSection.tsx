'use client'

import { SKILL_GROUPS } from '../data/portfolio'

export default function StackSection() {
  return (
    <section id="stack" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="mb-8">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-2">
            Stack
          </div>
          <h2 className="font-medium text-[clamp(28px,3.6vw,46px)] leading-[1.08] tracking-[-0.03em] text-bone">
            Operational tooling &amp;{' '}
            <em className="font-serif italic font-normal text-muted">engineering matrix.</em>
          </h2>
        </div>

        <div className="frosted-panel rounded-[20px] divide-y divide-bone/[0.08]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-3 md:gap-8 px-6 py-5 items-baseline"
            >
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.07em] text-ember">
                {group.title}
              </h3>
              <p className="text-[15px] text-bone/90 leading-relaxed">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
