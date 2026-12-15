'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import { BotAvatar } from 'bot-avatars'
import { AGENT_ROSTER, PROJECTS } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

export default function WorkSection() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const [activeBotId, setActiveBotId] = useState<string>(AGENT_ROSTER[0].id)

  const featuredProjects = PROJECTS.filter((p) => p.featured)
  const coreProjects = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember lg:pt-3.5">
            Systems
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Defense, ontology, and{' '}
            <em className="font-serif italic font-normal text-muted">adversarial tooling.</em>
          </h2>
        </div>

        {/* Flagship Systems */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {featuredProjects.map((project) => {
            const isActive = hoveredProject === project.id
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <BorderBeam
                  size="md"
                  colorVariant="sunset"
                  theme="dark"
                  active={isActive}
                  borderRadius={22}
                  strength={0.85}
                  duration={3.4}
                >
                  <SpotlightCard className="p-7 sm:p-8 rounded-[22px] h-full flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div className="grid place-items-center w-16 h-16 rounded-2xl border border-bone/[0.08] bg-black/25 shrink-0">
                          <ThinkingOrb
                            state={project.orbState}
                            size={32}
                            theme="dark"
                            color="#e8643a"
                            aria-label={`${project.title} indicator`}
                          />
                        </div>
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember">
                            {project.category}
                          </div>
                          <h3 className="text-2xl font-medium tracking-tight text-bone mt-0.5">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                        {project.status}
                      </span>
                    </div>

                    <p className="text-muted text-[15.5px] leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11.5px] text-dim pt-4 border-t border-bone/[0.08]">
                      {project.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </SpotlightCard>
                </BorderBeam>
              </div>
            )
          })}
        </div>

        {/* Core Platforms & Research Systems */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coreProjects.map((project, idx) => {
            const isActive = hoveredProject === project.id
            const isLastOdd = coreProjects.length % 2 === 1 && idx === coreProjects.length - 1
            return (
              <div
                key={project.id}
                className={isLastOdd ? 'md:col-span-2' : ''}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <BorderBeam
                  size="md"
                  colorVariant="mono"
                  theme="dark"
                  active={isActive}
                  borderRadius={20}
                  strength={0.7}
                  duration={3.6}
                >
                  <SpotlightCard className="p-6 sm:p-7 rounded-[20px] h-full flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember">
                          {project.category}
                        </div>
                        <h3 className="text-xl font-medium tracking-tight text-bone mt-0.5">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-dim">
                          {project.status}
                        </span>
                        {project.link && (
                          <a
                            href={project.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[13.5px] text-bone border-b border-bone/[0.18] pb-0.5 hover:border-ember hover:text-ember transition-colors"
                          >
                            <span>{project.link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-muted text-[15px] leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11.5px] text-dim pt-4 border-t border-bone/[0.08]">
                      {project.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </SpotlightCard>
                </BorderBeam>
              </div>
            )
          })}
        </div>

        {/* Chakravyu & SoTaNik_AI Working Agents */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-ember mb-1">
                Chakravyu &amp; SoTaNik_AI · Active Agents
              </p>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-bone">
                Autonomous defense &amp; intelligence agents
              </h3>
            </div>
            <p className="font-mono text-xs text-dim">Select an agent to activate</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {AGENT_ROSTER.map((bot) => {
              const isSelected = activeBotId === bot.id
              return (
                <BorderBeam
                  key={bot.id}
                  size="sm"
                  colorVariant="sunset"
                  theme="dark"
                  active={isSelected}
                  borderRadius={16}
                  strength={0.75}
                >
                  <button
                    type="button"
                    onClick={() => setActiveBotId(bot.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left editorial-card rounded-[16px] p-4 flex flex-col gap-3 transition-colors h-full ${
                      isSelected ? 'border-ember/50 bg-surface-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <BotAvatar
                        type={bot.type}
                        state={isSelected ? 'working' : 'default'}
                        size={52}
                        color={bot.color}
                        theme="dark"
                        shading="plastic"
                        interactive
                      />
                      <span
                        className={`font-mono text-[10.5px] uppercase tracking-[0.06em] ${
                          isSelected ? 'text-ember' : 'text-dim'
                        }`}
                      >
                        {bot.system}
                      </span>
                    </div>

                    <div>
                      <div className="font-medium text-[15px] text-bone leading-snug">
                        {bot.name}
                      </div>
                      <div className="font-mono text-[11px] text-ember mt-0.5">
                        {bot.role}
                      </div>
                      <p className="text-[12.5px] text-muted mt-1.5 leading-relaxed">
                        {bot.task}
                      </p>
                    </div>
                  </button>
                </BorderBeam>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
