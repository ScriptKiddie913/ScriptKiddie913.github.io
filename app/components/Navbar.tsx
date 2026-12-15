'use client'

import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { ThinkingOrb } from 'thinking-orbs'
import { MetalFx, MetalBadge, useMetalBend } from 'metal-fx'

interface NavbarProps {
  onOpenCommandMenu: () => void
}

export default function Navbar({ onOpenCommandMenu }: NavbarProps) {
  const [shortcutLabel, setShortcutLabel] = useState('⌘K')
  const menuBtnRef = useRef<HTMLDivElement>(null)
  useMetalBend(menuBtnRef)

  useEffect(() => {
    if (
      typeof navigator !== 'undefined' &&
      !/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
    ) {
      setShortcutLabel('Ctrl K')
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 flex items-center bg-gradient-to-b from-obsidian/90 to-obsidian/60 backdrop-blur-md border-b border-bone/[0.08]">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7 flex items-center justify-between w-full">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-bone hover:text-white transition-colors"
          aria-label="disavowed913 — home"
        >
          <ThinkingOrb
            state="working"
            size={32}
            theme="dark"
            color="#ece5db"
            aria-label="Agent status"
          />
          <span>disavowed913</span>
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex items-center gap-2 font-mono text-xs font-medium text-muted px-3 py-2 border border-bone/[0.08] rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-ember status-dot" />
            Open to engagements
          </span>

          <div className="hidden sm:block">
            <MetalBadge theme="dark" strength={0.85} textColor="#0b0a09">
              OSINT
            </MetalBadge>
          </div>

          <MetalFx
            ref={menuBtnRef}
            preset="silver"
            theme="dark"
            strength={0.75}
            innerShadow
          >
            <button
              type="button"
              onClick={onOpenCommandMenu}
              aria-haspopup="dialog"
              aria-label="Open command menu"
              className="inline-flex items-center gap-2.5 px-3 py-2 rounded-[10px] bg-surface text-muted hover:text-bone text-[13px] transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Menu</span>
              <kbd className="hidden sm:inline-block font-mono text-[11px] leading-none px-1.5 py-1 border border-bone/[0.16] rounded-md text-muted bg-bone/[0.03]">
                {shortcutLabel}
              </kbd>
            </button>
          </MetalFx>
        </div>
      </div>
    </header>
  )
}
