'use client'

import Image from 'next/image'

const NAV_LINKS = [
  { label: 'Profile', href: '#about' },
  { label: 'Systems', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 flex items-center bg-gradient-to-b from-obsidian/90 to-obsidian/60 backdrop-blur-md border-b border-bone/[0.08]">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7 flex items-center justify-between w-full gap-6">
        <a
          href="#top"
          className="flex items-center gap-3 font-semibold tracking-tight text-bone hover:text-white transition-colors shrink-0"
          aria-label="disavowed913 — home"
        >
          <Image
            src="/logo.png"
            alt="disavowed913 logo"
            width={34}
            height={34}
            priority
            className="w-[34px] h-[34px] rounded-lg object-cover object-top border border-bone/15"
          />
          <span>disavowed913</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 font-mono text-xs font-medium text-muted"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-bone transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-muted shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-ember status-dot" />
          <span className="hidden sm:inline">Open to engagements</span>
        </span>
      </div>
    </header>
  )
}
