'use client'

import { useEffect, useRef, useState } from 'react'
import { PRINCIPLES } from '../data/portfolio'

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
    <section id="principles" className="py-16 sm:py-22">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-7">
        <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-ember mb-5">
          Principles
        </div>

        <p
          ref={quoteRef}
          className="text-[clamp(28px,4.2vw,56px)] leading-[1.12] tracking-[-0.035em] font-medium max-w-[1040px]"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-10 border-t border-bone/[0.08]">
          {PRINCIPLES.map((item) => (
            <div key={item.title}>
              <h3 className="font-medium text-[18px] tracking-tight text-bone mb-2.5">
                {item.title}
              </h3>
              <p className="text-muted text-[15px] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 font-serif italic text-[22px] text-muted">
          Security isn’t a product, it’s a mindset. Stay curious. Stay vigilant.
        </p>
      </div>
    </section>
  )
}
