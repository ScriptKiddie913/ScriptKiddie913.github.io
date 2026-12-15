'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import { BorderBeam } from 'border-beam'
import { BotAvatar } from 'bot-avatars'
import { CHAKRAVYU_AGENTS, PROJECTS, type ProjectItem } from '../data/portfolio'

const CATEGORIES: ('All' | ProjectItem['category'])[] = [
  'All',
  'Defense',
  'Memory & AI',
  'Intelligence',
  'Red-Team',
  'Range',
]

export default function WorkSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All')
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id)
  const [activeAgentId, setActiveAgentId] = useState<string>(CHAKRAVYU_AGENTS[0].id)

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  const activeProject =
    filtered.find((p) => p.id === selectedProjectId) ?? filtered[0] ?? PROJECTS[0]

  return (
    <section id="work" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-2">
              Systems
            </div>
            <h2 className="font-medium text-[clamp(28px,3.6vw,46px)] leading-[1.08] tracking-[-0.03em] text-bone">
              Defense, intelligence, and{' '}
              <em className="font-serif italic font-normal text-muted">adversarial tooling.</em>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5 frosted-subtle p-1.5 rounded-xl"
            role="group"
            aria-label="Filter systems by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category)
                    const nextList =
                      category === 'All'
                        ? PROJECTS
                        : PROJECTS.filter((p) => p.category === category)
                    if (nextList.length > 0) {
                      setSelectedProjectId(nextList[0].id)
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                    active
                      ? 'bg-bone/15 text-bone'
                      : 'text-muted hover:text-bone'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Master-Detail Interactive Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-4">
          <div className="frosted-panel rounded-[20px] p-2.5 divide-y divide-bone/[0.07] min-w-0">
            {filtered.map((project) => {
              const selected = project.id === activeProject.id
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all flex items-center justify-between gap-3 ${
                    selected
                      ? 'bg-bone/[0.08] text-bone'
                      : 'text-muted hover:text-bone hover:bg-bone/[0.03]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-medium text-[15.5px] truncate">
                        {project.title}
                      </span>
                      {project.link && (
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ember">
                          Live
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[11px] text-dim mt-0.5">
                      {project.category}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.06em] shrink-0 ${
                      selected ? 'text-ember' : 'text-dim'
                    }`}
                  >
                    {project.status}
                  </span>
                </button>
              )
            })}
          </div>

          <BorderBeam
            size="md"
            colorVariant="sunset"
            theme="dark"
            borderRadius={20}
            strength={0.6}
            duration={4}
            className="w-full max-w-full min-w-0"
          >
            <div className="frosted-panel rounded-[20px] p-5 sm:p-8 h-full flex flex-col justify-between gap-6 min-w-0">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-bone/[0.08]">
                  <div className="flex items-center gap-4">
                    <div className="grid place-items-center w-14 h-14 rounded-2xl frosted-subtle shrink-0">
                      <ThinkingOrb
                        state={activeProject.orbState}
                        size={32}
                        theme="dark"
                        color="#e07b39"
                        aria-label={`${activeProject.title} indicator`}
                      />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember">
                        {activeProject.category} · {activeProject.status}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-bone mt-0.5">
                        {activeProject.title}
                      </h3>
                    </div>
                  </div>

                  {activeProject.link && (
                    <a
                      href={activeProject.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl frosted-subtle font-mono text-xs text-bone hover:border-ember/50 hover:text-ember transition-colors"
                    >
                      <span>{activeProject.link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <p className="text-bone/90 text-[16px] leading-relaxed mt-5">
                  {activeProject.description}
                </p>

                <div className="frosted-subtle rounded-xl p-4 mt-5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-dim mb-1">
                    Architecture Note
                  </div>
                  <p className="text-[14px] text-muted leading-relaxed">
                    {activeProject.architecture}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-bone/[0.08]">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-dim mb-2.5">
                  Stack &amp; Components
                </div>
                <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 font-mono text-xs text-muted">
                  {activeProject.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </BorderBeam>
        </div>

        {/* Chakravyu Working Ransomware Defense Agents */}
        <div className="frosted-panel rounded-[20px] p-6 sm:p-7 mt-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-bone/[0.08]">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.08em] text-ember">
                Chakravyu · Main Working Agents
              </div>
              <p className="text-sm text-muted mt-1">
                Coordinated endpoint agents handling telemetry, behavioral correlation, volatile memory triage, and automated containment.
              </p>
            </div>
            <a
              href="https://chakravyu.sotanikai.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-bone hover:text-ember transition-colors shrink-0"
            >
              <span>chakravyu.sotanikai.in</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5">
            {CHAKRAVYU_AGENTS.map((agent) => {
              const selected = activeAgentId === agent.id
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setActiveAgentId(agent.id)}
                  className={`text-left rounded-2xl p-4 transition-all border ${
                    selected
                      ? 'bg-bone/[0.07] border-ember/45'
                      : 'frosted-subtle hover:border-bone/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <BotAvatar
                      type={agent.type}
                      state={selected ? 'working' : 'default'}
                      size={48}
                      color={agent.color}
                      theme="dark"
                      shading="plastic"
                      interactive
                    />
                    <span
                      className={`font-mono text-[10.5px] uppercase tracking-[0.06em] ${
                        selected ? 'text-ember' : 'text-dim'
                      }`}
                    >
                      {selected ? 'Active' : 'Ready'}
                    </span>
                  </div>
                  <div className="font-medium text-[15px] text-bone">{agent.name}</div>
                  <div className="font-mono text-[11px] text-ember mt-0.5">{agent.role}</div>
                  <p className="text-[12.5px] text-muted mt-2 leading-relaxed">
                    {agent.responsibility}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
