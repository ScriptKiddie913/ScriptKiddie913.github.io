'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Award,
  Briefcase,
  Cpu,
  Home,
  Layers,
  Mail,
  User,
  type LucideIcon,
} from 'lucide-react'

const DOCK_ITEMS: { id: string; href: string; label: string; Icon: LucideIcon }[] = [
  { id: 'top', href: '#top', label: 'Home', Icon: Home },
  { id: 'about', href: '#about', label: 'Profile', Icon: User },
  { id: 'work', href: '#work', label: 'Systems', Icon: Layers },
  { id: 'experience', href: '#experience', label: 'Experience', Icon: Briefcase },
  { id: 'stack', href: '#stack', label: 'Stack', Icon: Cpu },
  { id: 'credentials', href: '#credentials', label: 'Credentials', Icon: Award },
  { id: 'contact', href: '#contact', label: 'Contact', Icon: Mail },
]

export default function FloatingDock() {
  const [activeId, setActiveId] = useState('top')
  const [scales, setScales] = useState<Record<string, number>>({})
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.4
      let current = DOCK_ITEMS[0].id
      for (const item of DOCK_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= y) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const next: Record<string, number> = {}
    for (const item of DOCK_ITEMS) {
      const el = itemRefs.current[item.id]
      if (!el) continue
      const rect = el.getBoundingClientRect()
      const dist = Math.abs(e.clientX - (rect.left + rect.width / 2))
      next[item.id] = 1 + Math.max(0, 1 - dist / 110) * 0.5
    }
    setScales(next)
  }

  const handlePointerLeave = () => setScales({})

  return (
    <div
      className="fixed inset-x-0 bottom-3 sm:bottom-5 z-50 flex justify-center px-3 pointer-events-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <nav
        aria-label="Sections"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="pointer-events-auto flex items-end gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded-[18px] sm:rounded-[20px] frosted-panel max-w-full"
      >
        {DOCK_ITEMS.map(({ id, href, label, Icon }) => {
          const active = activeId === id
          const scale = scales[id] ?? 1
          return (
            <a
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el
              }}
              href={href}
              aria-label={label}
              style={{
                transform: `scale(${scale})`,
                margin: scale > 1 ? `0 ${(scale - 1) * 10}px` : undefined,
              }}
              className={`group relative grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-[11px] sm:rounded-[13px] border origin-bottom transition-colors duration-200 shrink-0 ${
                active
                  ? 'text-bone bg-bone/[0.1] border-bone/[0.18]'
                  : 'text-muted bg-white/[0.025] border-bone/[0.07] hover:text-bone hover:bg-bone/[0.08] hover:border-bone/[0.14]'
              }`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              {active && (
                <span className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-ember" />
              )}
              <span className="pointer-events-none hidden sm:block absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all font-mono text-[11.5px] font-medium px-2.5 py-1.5 rounded-lg bg-bone text-[#15110e] whitespace-nowrap">
                {label}
              </span>
            </a>
          )
        })}
      </nav>
    </div>
  )
}
