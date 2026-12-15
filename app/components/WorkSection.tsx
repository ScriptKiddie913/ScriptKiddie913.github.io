'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import { BotAvatar } from 'bot-avatars'
import { MetalBadge } from 'metal-fx'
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
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">02</b>Systems
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Defense, intelligence, and{' '}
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
                      <MetalBadge theme="dark" strength={0.85} textColor="#0b0a09">
                        Flagship
                      </MetalBadge>
                    </div>

                    <p className="text-muted text-[15.5px] leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11.5px] font-medium text-muted px-2.5 py-1 rounded-md bg-bone/[0.05]"
                        >
                          {t}
                        </span>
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

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-[11px] px-2.5 py-1 border border-bone/[0.14] rounded-full text-muted">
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

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11.5px] font-medium text-muted px-2.5 py-1 rounded-md bg-bone/[0.05]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </BorderBeam>
              </div>
            )
          })}
        </div>

        {/* Autonomous Agent Units */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-ember mb-1">
                SoTaNik_AI · Autonomous Units
              </p>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-bone">
                Active modules across the stack
              </h3>
            </div>
            <p className="font-mono text-xs text-dim">Click any unit to toggle active state</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                    className={`w-full text-left editorial-card rounded-[16px] p-4 flex flex-col gap-2.5 transition-colors h-full ${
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
                        className={`font-mono text-[10px] uppercase tracking-[0.05em] px-2 py-0.5 rounded ${
                          isSelected
                            ? 'text-ember bg-ember/15'
                            : 'text-dim bg-bone/[0.04]'
                        }`}
                      >
                        {isSelected ? 'Working' : 'Standby'}
                      </span>
                    </div>

                    <div>
                      <div className="font-medium text-[14.5px] text-bone leading-snug">
                        {bot.name}
                      </div>
                      <div className="font-mono text-[11px] text-ember mt-0.5">
                        {bot.role}
                      </div>
                      <p className="text-[12px] text-muted mt-1 leading-relaxed">{bot.task}</p>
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
