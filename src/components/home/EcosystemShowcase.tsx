'use client'

import React from 'react'

import { CardDeal, type DealCard } from '@/components/ui/card-deal'

const OGS_PILLARS = [
  {
    title: 'Gaming',
    line: 'Primary operational focus, targeting 50+ gaming projects by 31 March 2027.',
  },
  {
    title: 'Software',
    line: 'Applications, business tools and customised systems built for real-world needs.',
  },
  {
    title: 'AI & Tech',
    line: 'Artificial intelligence, automation and emerging technologies across industries.',
  },
  {
    title: 'People & Trust',
    line: 'Dependable technology, clear communication and long-term relationships.',
  },
] as const

const DEAL_CARDS: DealCard[] = OGS_PILLARS.map((item) => ({
  label: `${item.title}: ${item.line}`,
  content: (
    <div className="h-full w-full bg-[var(--deal-bg,#ffffff)] text-[var(--deal-ink,#18181b)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] font-medium leading-none tracking-[-0.03em]">
          {item.title}
        </span>
        <span className="max-w-[78%] text-[3.8cqw] leading-[1.35] text-[var(--deal-mute,#52525b)]">
          {item.line}
        </span>
      </div>
    </div>
  ),
}))

export function EcosystemShowcase() {
  return (
    <div
      className="w-full"
      style={{
        fontFamily:
          'var(--font-inter), "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <CardDeal
        cards={DEAL_CARDS}
        tint="#0a45ff"
        tintInk="#ffffff"
        curl={100}
        radius={22}
        length={2.8}
        headroom={0.2}
        footroom={0.12}
      >
        <div className="absolute inset-0 bg-[#040a26]" />
        <div
          className="absolute inset-x-0 top-0 h-[18svh] bg-[linear-gradient(180deg,#fafafa_0%,rgba(250,250,250,0.4)_50%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: 'calc(0.08 + var(--form) * 0.92)',
            translate: '0 calc((1 - var(--form)) * 18svh)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#dfe7ff_0%,#7d9bff_16%,#2f63ff_32%,#0a45ff_46%,#0a2a9e_64%,#071547_82%,transparent_96%)]" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(250,250,250,0)_0%,rgba(250,250,250,0.12)_25%,rgba(250,250,250,0.45)_55%,rgba(250,250,250,0.88)_84%,#fafafa_100%)]"
          style={{ opacity: 'clamp(0, (var(--form) - 0.6) * 2.5, 1)' }}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center text-white">
          <h2
            className="text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-balance"
            style={{
              opacity: 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
              translate: '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)',
              filter: 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))',
            }}
          >
            <span className="block">Four Core Pillars.</span>
            <span className="block text-white/55">Built for the Future.</span>
          </h2>
        </div>
      </CardDeal>
    </div>
  )
}
