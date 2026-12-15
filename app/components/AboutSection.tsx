'use client'

import { useState } from 'react'
import { BotAvatar } from 'bot-avatars'
import { COMPETENCY_AREAS } from '../data/portfolio'

export default function AboutSection() {
  const [activeId, setActiveId] = useState(COMPETENCY_AREAS[0].id)
  const activeArea =
    COMPETENCY_AREAS.find((area) => area.id === activeId) ?? COMPETENCY_AREAS[0]

  return (
    <section id="about" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-2">
              Profile
            </div>
            <h2 className="font-medium text-[clamp(28px,3.6vw,46px)] leading-[1.08] tracking-[-0.03em] text-bone max-w-[760px]">
              Cybersecurity research, typed ontologies, and{' '}
              <em className="font-serif italic font-normal text-muted">
                no-human-in-the-loop defense.
              </em>
            </h2>
          </div>
          <p className="font-mono text-xs text-dim max-w-[340px]">
            Founder of SoTaNik_AI · Security &amp; AI Intern at Mondee · B.Tech CSE at KIIT
          </p>
        </div>

        {/* Frosted-glass executive narrative */}
        <div className="frosted-panel rounded-[20px] p-6 sm:p-8 mb-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <p className="text-[17px] leading-[1.65] text-bone">
            Founder of <strong className="font-medium text-ember">SoTaNik_AI</strong>, an
            independent security research practice building local-first, privacy-preserving
            intelligence and defense tooling — from causal memory graphs in{' '}
            <strong className="font-medium">AiBrain</strong> to multi-agent ransomware containment
            in <strong className="font-medium">Chakravyu</strong> and geospatial correlation in{' '}
            <strong className="font-medium">Perseus</strong>.
          </p>
          <p className="text-[16px] leading-[1.65] text-muted">
            Currently engineering self-learning firewall systems and automated stealer-log
            credential pipelines at <strong className="text-bone font-medium">Mondee</strong>,
            alongside offensive security research across web, API, and C2 infrastructure —
            including a{' '}
            <strong className="text-bone font-medium">
              confirmed P1-severity disclosure to NASA
            </strong>
            .
          </p>
        </div>

        {/* Interactive Focus Domain Explorer (replaces 4 identical static boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-4">
          <div className="flex flex-col gap-2">
            {COMPETENCY_AREAS.map((area) => {
              const selected = area.id === activeArea.id
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  aria-pressed={selected}
                  className={`text-left px-5 py-4 rounded-2xl transition-all border ${
                    selected
                      ? 'frosted-panel border-ember/50 text-bone'
                      : 'frosted-subtle text-muted hover:text-bone hover:border-bone/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-[16px]">{area.title}</span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.06em] ${
                        selected ? 'text-ember' : 'text-dim'
                      }`}
                    >
                      {selected ? 'Active' : 'Inspect'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="frosted-panel rounded-[20px] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember mb-1.5">
                  Domain Capabilities
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-bone">
                  {activeArea.title}
                </h3>
                <p className="text-[15px] text-muted mt-2 leading-relaxed">
                  {activeArea.summary}
                </p>
              </div>
              <div className="shrink-0 hidden sm:block">
                <BotAvatar
                  type={activeArea.botType}
                  state="working"
                  size={56}
                  color={activeArea.botColor}
                  theme="dark"
                  shading="plastic"
                  interactive
                />
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-bone/[0.08]">
              {activeArea.items.map((item) => (
                <li
                  key={item}
                  className="frosted-subtle rounded-xl px-4 py-3 text-[13.5px] leading-snug text-bone/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
