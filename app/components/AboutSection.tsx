'use client'

import { COMPETENCY_AREAS } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 lg:gap-10">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember lg:pt-3.5">
            Profile
          </div>

          <div>
            <div className="grid gap-5 max-w-[760px] text-[18px] text-muted leading-[1.7]">
              <p className="text-[clamp(21px,2.3vw,28px)] leading-[1.45] text-bone tracking-[-0.015em]">
                Cybersecurity researcher and AI systems engineer working at the intersection of
                offensive security, typed ontologies, and autonomous defense agents.
              </p>
              <p>
                Founder of <b className="text-bone font-medium">SoTaNik_AI</b>, an independent
                research practice building local-first, privacy-preserving intelligence and security
                tooling — from causal memory graphs in <b className="text-bone font-medium">AiBrain</b>{' '}
                to multi-agent ransomware containment in <b className="text-bone font-medium">Chakravyu</b>{' '}
                and real-time geospatial correlation in <b className="text-bone font-medium">Perseus</b>.
              </p>
              <p>
                Currently engineering self-learning firewall systems and automated stealer-log
                credential pipelines at <b className="text-bone font-medium">Mondee</b>, alongside
                vulnerability research including a{' '}
                <b className="text-bone font-medium">confirmed P1-severity disclosure to NASA</b>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-10">
              {COMPETENCY_AREAS.map((area) => (
                <SpotlightCard key={area.title} className="p-7">
                  <h3 className="font-medium text-[18px] tracking-[-0.015em] text-bone mb-4">
                    {area.title}
                  </h3>
                  <ul className="grid gap-2.5">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-[14.5px] leading-[1.5] text-muted before:content-[''] before:absolute before:left-0 before:top-[0.62em] before:w-2 before:h-px before:bg-dim"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
