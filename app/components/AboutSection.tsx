'use client'

import { COMPETENCY_AREAS } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 lg:gap-10">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">01</b>Profile
          </div>

          <div>
            <div className="grid gap-5 max-w-[760px] text-[18px] text-muted leading-[1.7]">
              <p className="text-[clamp(21px,2.3vw,28px)] leading-[1.45] text-bone tracking-[-0.015em]">
                Cybersecurity researcher and AI systems engineer with hands-on expertise across
                offensive security, threat intelligence, and applied machine learning.
              </p>
              <p>
                Founder of <b className="text-bone font-medium">SoTaNik_AI</b>, an independent
                security research practice building local-first, privacy-preserving security and
                intelligence tooling. Proven track record in vulnerability research and bug bounty
                hunting — including a{' '}
                <b className="text-bone font-medium">confirmed P1-severity disclosure to NASA</b>.
              </p>
              <p>
                Alongside offensive engagements and CTF design (<b className="text-bone font-medium">SCPCTF</b>,{' '}
                <b className="text-bone font-medium">IMFCTF</b>), I engineer SOC-grade detection
                systems, reverse-engineer malware, and build autonomous AI agents for real-time
                defense and threat correlation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-10">
              {COMPETENCY_AREAS.map((area) => (
                <SpotlightCard key={area.code} className="p-7">
                  <h3 className="font-medium text-[18px] tracking-[-0.015em] text-bone mb-4 flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-medium text-ember">
                      {area.code}
                    </span>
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
