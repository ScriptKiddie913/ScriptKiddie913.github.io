'use client'

import { CERTIFICATION_GROUPS } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">05</b>Credentials
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Verified across{' '}
            <em className="font-serif italic font-normal text-muted">
              offensive, DFIR, and cloud.
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTIFICATION_GROUPS.map((group) => (
            <SpotlightCard key={group.id} className="p-6 sm:p-7">
              <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ember mb-5">
                {group.track}
              </div>

              <ul className="divide-y divide-bone/[0.08]">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <div className="text-[15px] font-medium text-bone leading-snug">
                        {item.name}
                      </div>
                      <div className="text-[13px] text-muted mt-0.5">{item.issuer}</div>
                    </div>
                    {item.detail && (
                      <span className="font-mono text-[11.5px] text-dim shrink-0">
                        {item.detail}
                      </span>
                    )}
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
