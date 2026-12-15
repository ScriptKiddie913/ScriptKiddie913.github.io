'use client'

import { EDUCATION, EXPERIENCES } from '../data/portfolio'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-2">
              Experience
            </div>
            <h2 className="font-medium text-[clamp(28px,3.6vw,46px)] leading-[1.08] tracking-[-0.03em] text-bone">
              Field work,{' '}
              <em className="font-serif italic font-normal text-muted">
                engineering &amp; research.
              </em>
            </h2>
          </div>
          <p className="font-mono text-xs text-dim">
            {EDUCATION.degree} · {EDUCATION.school} · CGPA {EDUCATION.cgpa}
          </p>
        </div>

        <div className="frosted-panel rounded-[20px] divide-y divide-bone/[0.08]">
          {EXPERIENCES.map((item) => (
            <div
              key={`${item.org}-${item.role}`}
              className="grid grid-cols-1 md:grid-cols-[160px_240px_1fr] gap-3 md:gap-8 p-6 sm:p-7 items-start"
            >
              <div className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-dim pt-1">
                {item.when}
              </div>

              <div>
                <h3 className="text-lg font-medium text-bone leading-snug">{item.role}</h3>
                <div className="text-ember text-sm font-medium mt-0.5">{item.org}</div>
                {item.meta && (
                  <div className="font-mono text-[11.5px] text-dim mt-1.5">{item.meta}</div>
                )}
              </div>

              <div>
                {item.summary && (
                  <p className="text-[15px] text-muted leading-relaxed">{item.summary}</p>
                )}
                {item.bullets && (
                  <ul className={`grid gap-2 ${item.summary ? 'mt-3' : ''}`}>
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-5 text-[15px] text-muted leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.72em] before:w-2.5 before:h-px before:bg-ember"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}

          {/* Education Row */}
          <div className="grid grid-cols-1 md:grid-cols-[160px_240px_1fr] gap-3 md:gap-8 p-6 sm:p-7 items-center bg-white/[0.02] rounded-b-[20px]">
            <div className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-dim">
              {EDUCATION.period}
            </div>
            <div>
              <h3 className="text-lg font-medium text-bone leading-snug">{EDUCATION.degree}</h3>
              <div className="text-ember text-sm font-medium mt-0.5">{EDUCATION.school}</div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
              <span>{EDUCATION.location}</span>
              <span className="font-mono text-bone font-medium">CGPA {EDUCATION.cgpa}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
