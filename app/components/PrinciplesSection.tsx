'use client'

import { useEffect, useRef, useState } from 'react'
import { BorderBeam } from 'border-beam'
import { PRINCIPLES } from '../data/portfolio'
import SpotlightCard from './SpotlightCard'

const QUOTE_WORDS: { text: string; highlight?: boolean }[] = [
  { text: 'Think' },
  { text: 'like' },
  { text: 'an' },
  { text: 'attacker.' },
  { text: 'Defend' },
  { text: 'like' },
  { text: 'a' },
  { text: 'guardian.' },
  { text: 'Code', highlight: true },
  { text: 'like', highlight: true },
  { text: 'an', highlight: true },
  { text: 'architect.', highlight: true },
]

export default function PrinciplesSection() {
  const quoteRef = useRef<HTMLParagraphElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = quoteRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="principles" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">06</b>Principles
          </div>
          <div />
        </div>

        <p
          ref={quoteRef}
          className="text-[clamp(28px,4.4vw,60px)] leading-[1.12] tracking-[-0.035em] font-medium max-w-[1000px]"
        >
          {QUOTE_WORDS.map((word, index) => (
            <span key={`${word.text}-${index}`}>
              <span
                className={`inline-block transition-opacity duration-500 ease-editorial ${
                  word.highlight ? 'text-ember' : 'text-bone'
                } ${revealed ? 'opacity-100' : 'opacity-15'}`}
                style={{ transitionDelay: `${index * 35}ms` }}
              >
                {word.text}
              </span>{' '}
            </span>
          ))}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 mt-14 sm:mt-16">
          {PRINCIPLES.map((item, idx) => (
            <BorderBeam
              key={item.title}
              size="md"
              colorVariant={idx === 1 ? 'sunset' : 'mono'}
              theme="dark"
              borderRadius={18}
              strength={0.45}
              duration={4 + idx * 0.6}
            >
              <SpotlightCard className="p-7 h-full">
                <h3 className="font-medium text-[18px] tracking-tight text-bone mb-3">
                  {item.title}
                </h3>
                <p className="text-muted text-[15.5px] leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            </BorderBeam>
          ))}
        </div>

        <p className="mt-12 font-serif italic text-[24px] text-muted">
          Security isn’t a product, it’s a mindset. Stay curious. Stay vigilant.
        </p>
      </div>
    </section>
  )
}
