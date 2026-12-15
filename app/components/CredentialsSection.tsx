'use client'

import { CERTIFICATION_GROUPS } from '../data/portfolio'

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="mb-8">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-2">
            Credentials
          </div>
          <h2 className="font-medium text-[clamp(28px,3.6vw,46px)] leading-[1.08] tracking-[-0.03em] text-bone">
            Verified across{' '}
            <em className="font-serif italic font-normal text-muted">
              offensive, DFIR, and cloud.
            </em>
          </h2>
        </div>

        <div className="frosted-panel rounded-[20px] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-bone/[0.08]">
          <div className="divide-y divide-bone/[0.08]">
            {CERTIFICATION_GROUPS.slice(0, 2).map((group) => (
              <div key={group.id} className="p-6 sm:p-7">
                <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ember mb-4">
                  {group.track}
                </div>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 text-sm"
                    >
                      <div>
                        <span className="font-medium text-bone">{item.name}</span>
                        <span className="text-muted"> — {item.issuer}</span>
                      </div>
                      {item.detail && (
                        <span className="font-mono text-[11.5px] text-dim shrink-0">
                          {item.detail}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="divide-y divide-bone/[0.08]">
            {CERTIFICATION_GROUPS.slice(2).map((group) => (
              <div key={group.id} className="p-6 sm:p-7">
                <div className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ember mb-4">
                  {group.track}
                </div>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 text-sm"
                    >
                      <div>
                        <span className="font-medium text-bone">{item.name}</span>
                        <span className="text-muted"> — {item.issuer}</span>
                      </div>
                      {item.detail && (
                        <span className="font-mono text-[11.5px] text-dim shrink-0">
                          {item.detail}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
