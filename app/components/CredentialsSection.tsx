'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import {
  CREDENTIAL_FILTERS,
  CREDENTIALS,
  type CredentialCategory,
} from '../data/portfolio'

export default function CredentialsSection() {
  const [activeFilter, setActiveFilter] = useState<CredentialCategory>('all')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filtered =
    activeFilter === 'all'
      ? CREDENTIALS
      : CREDENTIALS.filter((cred) => cred.category === activeFilter)

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Clipboard API unavailable
    }
    setCopiedId(id)
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev))
    }, 1400)
  }

  return (
    <section id="credentials" className="py-24 sm:py-32">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5 lg:gap-10 mb-14 items-start">
          <div className="font-mono text-xs font-medium tracking-[0.08em] uppercase text-dim lg:pt-3.5">
            <b className="text-ember font-medium mr-2">04</b>Credentials
          </div>
          <h2 className="font-medium text-[clamp(30px,4.2vw,56px)] leading-[1.06] tracking-[-0.03em] max-w-[860px] text-bone">
            Seventeen certifications,{' '}
            <em className="font-serif italic font-normal text-muted">verifiable.</em>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter credentials">
          {CREDENTIAL_FILTERS.map((filter) => {
            const selected = activeFilter === filter.key
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveFilter(filter.key)}
                className={`font-mono text-[12.5px] font-medium px-3.5 py-2.5 rounded-full border transition-colors ${
                  selected
                    ? 'bg-bone text-[#15110e] border-bone'
                    : 'border-bone/[0.08] text-muted hover:text-bone hover:border-bone/[0.16]'
                }`}
              >
                {filter.label}
                <sup className="text-[10px] ml-1 opacity-60">{filter.count}</sup>
              </button>
            )
          })}
        </div>

        <div className="border border-bone/[0.08] rounded-[18px] overflow-hidden bg-surface">
          {filtered.map((cred) => {
            const isCopied = copiedId === cred.id
            return (
              <article
                key={cred.id}
                className="grid grid-cols-1 sm:grid-cols-[1fr_auto] lg:grid-cols-[minmax(0,1fr)_110px_250px] gap-3 sm:gap-5 items-center px-6 py-5 border-b border-bone/[0.08] last:border-b-0 hover:bg-bone/[0.03] transition-colors"
              >
                <div>
                  <h4 className="font-medium text-[16px] tracking-tight text-bone flex flex-wrap gap-x-2.5 gap-y-2 items-center">
                    <span>{cred.title}</span>
                    {cred.badge && (
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.05em] uppercase px-2 py-1 rounded-md text-ember bg-ember/[0.14]">
                        {cred.badge}
                      </span>
                    )}
                  </h4>
                  <small className="block text-muted text-[13.5px] mt-1">
                    {cred.issuer}
                  </small>
                </div>

                <time className="font-mono text-[13px] text-dim">{cred.date}</time>

                {cred.credentialId ? (
                  <button
                    type="button"
                    onClick={() => handleCopy(cred.id, cred.credentialId!)}
                    aria-label={`Copy credential ID ${cred.credentialId}`}
                    className={`sm:col-span-2 lg:col-span-1 justify-self-start lg:justify-self-end inline-flex items-center gap-2 font-mono text-xs px-2.5 py-2 rounded-lg border transition-colors max-w-full ${
                      isCopied
                        ? 'text-ember border-ember/40'
                        : 'text-dim border-transparent hover:text-bone hover:border-bone/[0.16]'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span className="truncate">
                      {isCopied ? 'Copied' : cred.credentialId}
                    </span>
                  </button>
                ) : (
                  <span className="hidden lg:block" />
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
