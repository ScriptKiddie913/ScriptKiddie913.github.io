'use client'

import { FOCUS_AREAS } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 lg:gap-10">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">01</b>About
          </div>

          <div>
            <div className="grid gap-5 max-w-[760px] text-[18px] text-muted leading-[1.7]">
              <p className="text-[clamp(21px,2.3vw,28px)] leading-[1.45] text-bone tracking-[-0.015em]">
                I’m a cybersecurity researcher, bug bounty hunter and dark web reconnaissance
                specialist. As founder of <b className="text-bone font-medium">SoTaNik_AI</b>, I
                combine AI-driven analysis with traditional penetration-testing methodology.
              </p>
              <p>
                My work spans <b className="text-bone font-medium">mobile application penetration testing</b>,{' '}
                <b className="text-bone font-medium">network security</b>,{' '}
                <b className="text-bone font-medium">web application security</b> and{' '}
                <b className="text-bone font-medium">advanced OSINT operations</b>. I research
                vulnerabilities through bug bounty platforms including ComOlho, compete in CTFs —
                picoCTF, HackTheBox, Defcon — and host my own sponsored event, SCPCTF.
              </p>
              <p>
                I build agentic systems that continuously monitor underground forums such as
                BreachForums and Nulled for data leaks, adapting automatically when domains shut
                down. In development: <b className="text-bone font-medium">SoTaNik OSINT HUB</b>, an
                LLM-backed tool for intelligence gathering and analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-10">
              {FOCUS_AREAS.map((area) => (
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
