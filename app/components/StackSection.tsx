'use client'

import { SKILL_GROUPS } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function StackSection() {
  return (
    <section id="stack" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember lg:pt-3.5">
            Stack
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Operational tooling &amp;{' '}
            <em className="font-serif italic font-normal text-muted">engineering stack.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SKILL_GROUPS.map((group) => (
            <SpotlightCard key={group.title} className="p-6 sm:p-7">
              <h3 className="font-medium text-[17px] tracking-tight text-bone mb-4">
                {group.title}
              </h3>
              <ul className="grid gap-1.5 font-mono text-[12.5px] text-muted">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-3.5 before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-px before:bg-dim"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
