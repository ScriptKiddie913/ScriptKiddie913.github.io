'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ThinkingOrb, type OrbState } from 'thinking-orbs'
import { MetalFx, useMetalBend } from 'metal-fx'
import { SOCIAL_LINKS } from '../data/portfolio'

type LiveTone = 'idle' | 'ok' | 'err'

export default function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [liveTone, setLiveTone] = useState<LiveTone>('idle')
  const [liveText, setLiveText] = useState('All fields are required.')
  const [orbState, setOrbState] = useState<OrbState>('breathing')

  const sendWrapRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  useMetalBend(sendWrapRef)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (website) return

    setSubmitting(true)
    setLiveTone('idle')
    setLiveText('Connecting…')
    setOrbState('connecting')

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(out.error || 'Delivery failed')
      }

      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
      setLiveTone('ok')
      setLiveText('Message delivered. Expect a reply soon.')
      setOrbState('breathing')
    } catch {
      setLiveTone('err')
      setLiveText('Couldn’t deliver that. Try again, or reach out on LinkedIn.')
      setOrbState('shaping')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="mb-8">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-2">
            Contact
          </div>
          <h2 className="font-medium text-[clamp(28px,3.6vw,46px)] leading-[1.08] tracking-[-0.03em] text-bone">
            Let’s talk about what you’re{' '}
            <em className="font-serif italic font-normal text-muted">defending.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6">
          <div className="frosted-panel rounded-[20px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-muted text-[16px] leading-relaxed">
                Available for security engineering, vulnerability research collaborations, and
                coordinated disclosure programs.
              </p>

              <div className="border-t border-bone/[0.08] mt-6">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group flex flex-wrap justify-between items-center gap-2 py-3.5 border-b border-bone/[0.08] font-medium text-bone hover:text-ember hover:pl-1.5 transition-all"
                  >
                    <span>{link.name}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-normal text-dim group-hover:text-bone transition-colors break-all">
                      <span>{link.handle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="font-mono text-xs text-dim">
              sagnik@sotanikai.in · Responsive across IST &amp; UTC overlaps
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="frosted-panel rounded-[20px] p-6 sm:p-8 grid gap-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium tracking-[0.05em] uppercase text-dim mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full frosted-subtle rounded-xl px-4 py-3 text-[15px] text-bone placeholder:text-[#685f57] focus:outline-none focus:border-ember/60 focus:ring-4 focus:ring-ember/15 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium tracking-[0.05em] uppercase text-dim mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full frosted-subtle rounded-xl px-4 py-3 text-[15px] text-bone placeholder:text-[#685f57] focus:outline-none focus:border-ember/60 focus:ring-4 focus:ring-ember/15 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-xs font-medium tracking-[0.05em] uppercase text-dim mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What’s this about?"
                className="w-full frosted-subtle rounded-xl px-4 py-3 text-[15px] text-bone placeholder:text-[#685f57] focus:outline-none focus:border-ember/60 focus:ring-4 focus:ring-ember/15 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-medium tracking-[0.05em] uppercase text-dim mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Scope, timeline, or the problem you’re trying to solve."
                className="w-full min-h-[140px] frosted-subtle rounded-xl px-4 py-3 text-[15px] text-bone placeholder:text-[#685f57] focus:outline-none focus:border-ember/60 focus:ring-4 focus:ring-ember/15 transition-all resize-y"
              />
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="absolute -left-[9999px] opacity-0 pointer-events-none"
            />

            <div className="flex items-center gap-4 flex-wrap">
              <MetalFx
                ref={sendWrapRef}
                preset="silver"
                theme="dark"
                innerShadow
                strength={0.75}
                disableGlow
                reflectionTargets={[statusRef]}
              >
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 min-w-[170px] px-5 py-3.5 rounded-[12px] font-medium text-[15px] text-bone hover:text-white disabled:opacity-60 disabled:cursor-progress transition-colors"
                >
                  <span>{submitting ? 'Sending…' : 'Send message'}</span>
                  <ArrowUpRight className="w-4 h-4 text-ember" />
                </button>
              </MetalFx>

              <div
                ref={statusRef}
                role="status"
                aria-live="polite"
                className={`flex items-center gap-3 font-mono text-[13px] font-medium min-h-[32px] px-2 rounded-lg ${
                  liveTone === 'ok'
                    ? 'text-bone'
                    : liveTone === 'err'
                    ? 'text-[#f08a6a]'
                    : 'text-muted'
                }`}
              >
                <ThinkingOrb
                  state={orbState}
                  size={20}
                  theme="dark"
                  color="#e07b39"
                  aria-hidden="true"
                />
                <span>{liveText}</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
