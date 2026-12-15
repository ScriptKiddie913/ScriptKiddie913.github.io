'use client'

import Image from 'next/image'
import { MetalText } from 'metal-fx'

export default function Footer() {
  return (
    <footer className="border-t border-bone/[0.08] pt-14 pb-16 md:pb-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="flex justify-between gap-8 flex-wrap items-end">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.png"
              alt="disavowed913 logo"
              width={44}
              height={44}
              className="w-11 h-11 rounded-xl object-cover object-top border border-bone/15 shrink-0"
            />
            <div>
              <MetalText
                font="500 22px/1.2 Inter, sans-serif"
                color="#ece5db"
                theme="dark"
              >
                Sagnik Saha
              </MetalText>
              <p className="text-dim text-[13.5px] mt-1 max-w-[520px]">
                Cybersecurity Researcher · AI Systems Engineer · Founder, SoTaNik_AI.
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="flex gap-5 flex-wrap font-mono text-[13px] font-medium text-muted"
          >
            <a href="#about" className="hover:text-ember transition-colors">
              Profile
            </a>
            <a href="#work" className="hover:text-ember transition-colors">
              Systems
            </a>
            <a href="#stack" className="hover:text-ember transition-colors">
              Stack
            </a>
            <a href="#credentials" className="hover:text-ember transition-colors">
              Credentials
            </a>
            <a href="#contact" className="hover:text-ember transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-9 pt-6 border-t border-bone/[0.08] font-mono text-xs text-dim flex justify-between gap-4 flex-wrap">
          <span>© 2026 Sagnik Saha · disavowed913 · ScriptKiddie913</span>
          <span>Kolkata, India · sagnik@sotanikai.in</span>
        </div>
      </div>
    </footer>
  )
}
