'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  Home,
  Layers,
  Mail,
  Quote,
  Search,
  User,
  type LucideIcon,
} from 'lucide-react'

interface CommandEntry {
  group: 'Navigate' | 'Links'
  label: string
  href: string
  hint?: string
  Icon: LucideIcon
}

const COMMANDS: CommandEntry[] = [
  { group: 'Navigate', label: 'Home', href: '#top', Icon: Home },
  { group: 'Navigate', label: 'Profile', href: '#about', Icon: User },
  { group: 'Navigate', label: 'Systems', href: '#work', Icon: Layers },
  { group: 'Navigate', label: 'Experience', href: '#experience', Icon: Briefcase },
  { group: 'Navigate', label: 'Stack', href: '#stack', Icon: Cpu },
  { group: 'Navigate', label: 'Credentials', href: '#credentials', Icon: Award },
  { group: 'Navigate', label: 'Principles', href: '#principles', Icon: Quote },
  { group: 'Navigate', label: 'Contact', href: '#contact', Icon: Mail },
  {
    group: 'Links',
    label: 'GitHub',
    href: 'https://github.com/ScriptKiddie913',
    hint: 'github.com',
    Icon: ArrowUpRight,
  },
  {
    group: 'Links',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sagnik-saha-7ba227237/',
    hint: 'linkedin.com',
    Icon: ArrowUpRight,
  },
  {
    group: 'Links',
    label: 'HackTheBox',
    href: 'https://app.hackthebox.com/users/2003556',
    hint: 'hackthebox.com',
    Icon: ArrowUpRight,
  },
  {
    group: 'Links',
    label: 'SoTaNik_AI',
    href: 'https://sotanikai.in',
    hint: 'sotanikai.in',
    Icon: ArrowUpRight,
  },
  {
    group: 'Links',
    label: 'SoTaNik Security Labs',
    href: 'https://labs.sotanikai.in',
    hint: 'labs.sotanikai.in',
    Icon: ArrowUpRight,
  },
]

interface CommandMenuProps {
  open: boolean
  onClose: () => void
  onOpen: () => void
}

export default function CommandMenu({ open, onClose, onOpen }: CommandMenuProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return COMMANDS
    return COMMANDS.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q))
  }, [query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query, open])

  useEffect(() => {
    if (open) {
      setQuery('')
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 0)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const execute = (entry: CommandEntry) => {
    onClose()
    if (entry.href.startsWith('#')) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'
      if (entry.href === '#top') {
        window.scrollTo({ top: 0, behavior })
      } else {
        document.getElementById(entry.href.slice(1))?.scrollIntoView({ behavior })
      }
    } else {
      window.open(entry.href, '_blank', 'noopener,noreferrer')
    }
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isK = (e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)
      if (isK) {
        e.preventDefault()
        open ? onClose() : onOpen()
        return
      }

      const tag = document.activeElement?.tagName ?? ''
      if (e.key === '/' && !/INPUT|TEXTAREA/.test(tag) && !open) {
        e.preventDefault()
        onOpen()
        return
      }

      if (!open) return

      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        if (filtered.length === 0) return
        setSelectedIndex((prev) =>
          (prev + (e.key === 'ArrowDown' ? 1 : -1) + filtered.length) % filtered.length
        )
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const target = filtered[selectedIndex]
        if (target) execute(target)
      } else if (e.key === 'Tab') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, selectedIndex, onClose, onOpen])

  if (!open) return null

  let lastGroup = ''

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 pb-4 bg-black/60 backdrop-blur-sm"
    >
      <div className="w-full max-w-[580px] border border-bone/[0.16] rounded-[18px] bg-surface shadow-[0_40px_100px_-20px_#000] overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-4 border-b border-bone/[0.08]">
          <Search className="w-4 h-4 text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or link…"
            autoComplete="off"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-menu-list"
            aria-activedescendant={filtered[selectedIndex] ? `cmd-opt-${selectedIndex}` : undefined}
            className="flex-1 bg-transparent border-0 outline-none text-base text-bone placeholder:text-dim"
          />
          <kbd className="font-mono text-[11px] px-1.5 py-1 border border-bone/[0.16] rounded-md text-muted bg-bone/[0.03]">
            Esc
          </kbd>
        </div>

        <ul
          id="command-menu-list"
          role="listbox"
          className="max-h-[min(380px,50vh)] overflow-auto p-2"
        >
          {filtered.length === 0 ? (
            <li role="presentation" className="p-7 text-center text-dim text-sm">
              No results
            </li>
          ) : (
            filtered.map((entry, idx) => {
              const showGroup = entry.group !== lastGroup
              lastGroup = entry.group
              const selected = idx === selectedIndex
              const Icon = entry.Icon
              return (
                <div key={`${entry.group}-${entry.label}`}>
                  {showGroup && (
                    <li
                      role="presentation"
                      className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-dim px-3 pt-3.5 pb-1.5"
                    >
                      {entry.group}
                    </li>
                  )}
                  <li
                    id={`cmd-opt-${idx}`}
                    role="option"
                    aria-selected={selected}
                    onClick={() => execute(entry)}
                    onPointerMove={() => setSelectedIndex(idx)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] cursor-pointer text-[15px] transition-colors ${
                      selected ? 'bg-bone/[0.07] text-bone' : 'text-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{entry.label}</span>
                    {entry.hint && (
                      <small className="ml-auto font-mono text-xs text-dim">
                        {entry.hint}
                      </small>
                    )}
                  </li>
                </div>
              )
            })
          )}
        </ul>

        <div className="flex gap-4 px-4 py-2.5 border-t border-bone/[0.08] font-mono text-[11.5px] text-dim">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  )
}
