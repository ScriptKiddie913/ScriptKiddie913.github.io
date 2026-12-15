'use client'

import {
  ADDITIONAL_TECH,
  PROGRAMMING_STACK,
  SECURITY_TOOLS,
  SPOKEN_LANGUAGES,
} from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function StackSection() {
  return (
    <section id="stack" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">05</b>Stack
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Tools I reach for{' '}
            <em className="font-serif italic font-normal text-muted">first.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
          <SpotlightCard className="p-7">
            <h3 className="font-medium text-[18px] tracking-tight text-bone mb-5 flex items-center gap-2.5">
              <span>Security tools</span>
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] uppercase text-ember ml-auto">
                Advanced
              </span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {SECURITY_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="font-mono text-[12.5px] font-medium text-muted px-3 py-2 rounded-lg bg-bone/[0.05]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-7">
            <h3 className="font-medium text-[18px] tracking-tight text-bone mb-5 flex items-center gap-2.5">
              <span>Programming</span>
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] uppercase text-ember ml-auto">
                Intermediate
              </span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {PROGRAMMING_STACK.map((lang) => (
                <span
                  key={lang}
                  className="font-mono text-[12.5px] font-medium text-muted px-3 py-2 rounded-lg bg-bone/[0.05]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-7">
            <h3 className="font-medium text-[18px] tracking-tight text-bone mb-5">
              Languages
            </h3>
            <div className="grid gap-2.5">
              {SPOKEN_LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="flex justify-between text-[15px] text-bone pb-2.5 border-b border-dashed border-bone/[0.08] last:border-b-0 last:pb-0"
                >
                  <span>{lang.name}</span>
                  <span className="font-mono text-[12.5px] text-dim">{lang.level}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        <SpotlightCard className="mt-3.5 p-7">
          <h3 className="font-medium text-[18px] tracking-tight text-bone mb-4">
            Also works with
          </h3>
          <div className="flex flex-wrap gap-2">
            {ADDITIONAL_TECH.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[12.5px] font-medium text-muted px-3 py-2 rounded-lg bg-bone/[0.05]"
              >
                {tech}
              </span>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}
