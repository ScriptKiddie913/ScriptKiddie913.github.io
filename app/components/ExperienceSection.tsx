'use client'

import { EDUCATION, EXPERIENCES } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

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
              className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-10 py-8 border-b border-bone/[0.08]"
            >
              <div className="font-mono text-[13px] font-medium text-dim lg:pt-1.5">
                {item.when}
              </div>

              <div>
                <h3 className="text-[clamp(20px,2vw,25px)] font-medium tracking-[-0.02em] text-bone">
                  {item.role}
                </h3>
                <div className="text-ember font-medium mt-1">{item.org}</div>
                {item.meta && (
                  <div className="font-mono text-[12px] text-dim mt-2">{item.meta}</div>
                )}
                {item.summary && (
                  <p className="mt-3.5 text-muted max-w-[720px]">{item.summary}</p>
                )}
                {item.bullets && (
                  <ul className="mt-3.5 grid gap-2 max-w-[720px]">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-6 text-muted text-[15.5px] before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-2.5 before:h-px before:bg-ember"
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

        {/* Education */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-10 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-5">
            Education
          </div>
          <SpotlightCard className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-medium text-bone">{EDUCATION.degree}</h3>
              <p className="text-ember text-sm font-medium mt-0.5">{EDUCATION.school}</p>
              <p className="font-mono text-xs text-dim mt-1.5">{EDUCATION.location}</p>
            </div>
            <div className="sm:text-right shrink-0">
              <div className="font-mono text-xs text-muted">{EDUCATION.period}</div>
              <div className="font-mono text-sm font-medium text-bone mt-1">
                CGPA {EDUCATION.cgpa}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
