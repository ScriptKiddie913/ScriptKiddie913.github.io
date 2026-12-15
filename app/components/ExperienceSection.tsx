'use client'

import { EXPERIENCES } from '../data/portfolio'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">03</b>Experience
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Field work,{' '}
            <em className="font-serif italic font-normal text-muted">on and off the clock.</em>
          </h2>
        </div>

        <div className="border-t border-bone/[0.08]">
          {EXPERIENCES.map((item) => (
            <div
              key={`${item.org}-${item.role}`}
              className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-10 py-9 border-b border-bone/[0.08]"
            >
              <div className="font-mono text-[13px] font-medium text-dim lg:pt-1.5">
                {item.when}
              </div>

              <div>
                <h3 className="text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.02em] text-bone">
                  {item.role}
                </h3>
                <div className="text-ember font-medium mt-1">{item.org}</div>
                {item.certId && (
                  <div className="font-mono text-[12.5px] text-dim mt-2.5">
                    Certificate ID: {item.certId}
                  </div>
                )}
                <p className="mt-4 text-muted max-w-[720px]">{item.summary}</p>
                {item.bullets && (
                  <ul className="mt-4 grid gap-2.5 max-w-[720px]">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-5.5 pl-6 text-muted text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2.5 before:h-px before:bg-ember"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
