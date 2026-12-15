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

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">02</b>Work
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Systems that watch, correlate and{' '}
            <em className="font-serif italic font-normal text-muted">adapt.</em>
          </h2>
        </div>

        <div className="grid gap-4">
          {PROJECTS.map((project) => {
            const isActive = hoveredProject === project.id
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <BorderBeam
                  size="md"
                  colorVariant={project.hot ? 'sunset' : 'mono'}
                  theme="dark"
                  active={isActive}
                  borderRadius={22}
                  strength={0.85}
                  duration={3.2}
                >
                  <SpotlightCard className="p-7 sm:p-9 rounded-[22px]">
                    <article className="grid grid-cols-1 lg:grid-cols-[96px_1fr_auto] gap-6 lg:gap-8 items-start">
                      <div className="grid place-items-center w-24 h-24 rounded-[20px] border border-bone/[0.08] bg-black/25">
                        <ThinkingOrb
                          state={project.orbState}
                          size={64}
                          theme="dark"
                          color={project.hot ? '#e8643a' : '#ece5db'}
                          aria-label={`${project.title} status indicator`}
                        />
                      </div>

                      <div>
                        <h3 className="text-[clamp(22px,2.4vw,30px)] font-medium tracking-[-0.025em] text-bone mb-3">
                          {project.title}
                        </h3>
                        <div className="space-y-2.5 text-muted max-w-[640px] text-[16px]">
                          {project.paragraphs.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-xs font-medium text-muted px-2.5 py-1.5 rounded-lg bg-bone/[0.05]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4">
                        {project.hot ? (
                          <MetalBadge theme="dark" strength={0.9} textColor="#0b0a09">
                            {project.status}
                          </MetalBadge>
                        ) : (
                          <span className="inline-flex items-center font-mono text-[11px] font-medium tracking-[0.04em] px-2.5 py-1.5 border border-bone/[0.16] rounded-full text-muted whitespace-nowrap">
                            {project.status}
                          </span>
                        )}

                        {project.link && (
                          <a
                            href={project.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-medium text-[14.5px] text-bone border-b border-bone/[0.16] pb-0.5 hover:border-ember hover:text-ember transition-colors"
                          >
                            <span>{project.link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  </SpotlightCard>
                </BorderBeam>
              </div>
            )
          })}
        </div>

        {/* Interactive Autonomous Agent Roster using BotAvatar */}
        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-ember mb-1">
                SoTaNik_AI · Agent Units
              </p>
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-bone">
                Specialized workers behind the pipeline
              </h3>
            </div>
            <p className="font-mono text-xs text-dim">
              Select a unit to inspect its active state
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {AGENT_ROSTER.map((bot) => {
              const isSelected = activeBotId === bot.id
              return (
                <BorderBeam
                  key={bot.id}
                  size="sm"
                  colorVariant="sunset"
                  theme="dark"
                  active={isSelected}
                  borderRadius={18}
                  strength={0.75}
                >
                  <button
                    type="button"
                    onClick={() => setActiveBotId(bot.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left editorial-card p-4 sm:p-5 flex flex-col items-start gap-3 transition-colors ${
                      isSelected ? 'border-ember/50 bg-surface-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <BotAvatar
                        type={bot.type}
                        state={isSelected ? 'working' : 'default'}
                        size={64}
                        color={bot.color}
                        theme="dark"
                        shading="plastic"
                        interactive
                      />
                      <span
                        className={`font-mono text-[10.5px] uppercase tracking-[0.05em] px-2 py-1 rounded-md ${
                          isSelected
                            ? 'text-ember bg-ember/15'
                            : 'text-dim bg-bone/[0.04]'
                        }`}
                      >
                        {isSelected ? 'Working' : 'Standby'}
                      </span>
                    </div>

                    <div>
                      <div className="font-medium text-[15px] text-bone leading-snug">
                        {bot.name}
                      </div>
                      <div className="font-mono text-[11.5px] text-ember mt-0.5">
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
