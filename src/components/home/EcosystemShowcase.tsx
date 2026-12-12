'use client'

import dynamic from 'next/dynamic'
import React, { useEffect, useRef, useState } from 'react'

import type { DealCard } from '@/components/ui/card-deal'
import { SafeImage } from '@/components/ui/SafeImage'

const CardDeal = dynamic(
  () => import('@/components/ui/card-deal').then((mod) => mod.CardDeal),
  { ssr: false },
)

const OGS_PILLARS = [
  {
    title: 'Gaming',
    line: 'Primary operational focus, targeting 50+ gaming projects by 31 March 2027.',
    image: '/images/pillars/gaming.webp',
  },
  {
    title: 'Software',
    line: 'Applications, business tools and customised systems built for real-world needs.',
    image: '/images/pillars/software.webp',
  },
  {
    title: 'AI & Tech',
    line: 'Artificial intelligence, automation and emerging technologies across industries.',
    image: '/images/pillars/ai-tech.webp',
  },
  {
    title: 'People & Trust',
    line: 'Dependable technology, clear communication and long-term relationships.',
    image: '/images/pillars/people-trust.webp',
  },
] as const

const DEAL_CARDS: DealCard[] = OGS_PILLARS.map((item) => ({
  label: `${item.title}: ${item.line}`,
  content: (
    <div className="relative h-full w-full overflow-hidden bg-white/75 text-[var(--deal-ink,#18181b)] backdrop-blur-md shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_18px_40px_rgba(4,10,38,0.12)] [container-type:size]">
      <SafeImage
        src={item.image}
        alt=""
        fill
        loading="lazy"
        sizes="(max-width: 640px) 90vw, 520px"
        className="object-cover object-center opacity-20"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.56) 48%, rgba(255, 255, 255, 0.88) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundColor: 'var(--deal-bg, transparent)',
          opacity: 0.82,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] font-medium leading-none tracking-[-0.03em] text-[var(--deal-ink,#18181b)]">
          {item.title}
        </span>
        <span className="max-w-[78%] text-[3.8cqw] leading-[1.35] text-[var(--deal-mute,#52525b)]">
          {item.line}
        </span>
      </div>
    </div>
  ),
}))

const TOP_EASED_BLEND =
  'linear-gradient(180deg, #fafafa 0%, #f2f5fe 16%, rgba(220, 230, 255, 0.92) 32%, rgba(148, 176, 255, 0.68) 50%, rgba(47, 99, 255, 0.34) 68%, rgba(12, 34, 118, 0.12) 84%, rgba(4, 10, 38, 0) 100%)'

const BOTTOM_EASED_BLEND =
  'linear-gradient(180deg, rgba(4, 10, 38, 0) 0%, rgba(8, 22, 82, 0.04) 10%, rgba(28, 66, 200, 0.14) 24%, rgba(112, 146, 255, 0.34) 40%, rgba(196, 212, 255, 0.62) 56%, rgba(235, 240, 255, 0.85) 72%, rgba(248, 249, 253, 0.96) 86%, #fafafa 100%)'

function ShowcaseBackdrop({ staticMode = false }: { staticMode?: boolean }) {
  return (
    <>
      <div className="absolute inset-0 bg-[#040a26]" />
      <div
        className="pointer-events-none absolute inset-x-[-15%] top-0 h-[56svh]"
        style={{
          background:
            'radial-gradient(80% 42% at 50% 0%, rgba(47, 99, 255, 0.36) 0%, rgba(10, 69, 255, 0.14) 48%, transparent 88%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
        style={
          staticMode
            ? { opacity: 0.14 }
            : {
                opacity: 'calc(0.14 + var(--form) * 0.86)',
                translate: '0 calc((1 - var(--form)) * 18svh)',
              }
        }
      >
        <div className="absolute inset-0 bg-[radial-gradient(58%_64%_at_50%_100%,#dfe7ff_0%,#7d9bff_16%,#2f63ff_32%,#0a45ff_46%,#0a2a9e_64%,#071547_82%,transparent_96%)]" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[42svh]"
        style={{ background: TOP_EASED_BLEND }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30svh]"
        style={
          staticMode
            ? { background: BOTTOM_EASED_BLEND, opacity: 0.4 }
            : {
                background: BOTTOM_EASED_BLEND,
                opacity: 'clamp(0.4, 0.4 + var(--form) * 0.6, 1)',
              }
        }
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pt-[14svh] pb-[4svh] text-center text-white">
        <h2
          className="text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-balance"
          style={
            staticMode
              ? undefined
              : {
                  opacity: 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
                  translate: '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)',
                  filter: 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))',
                }
          }
        >
          <span className="block">Four Core Pillars.</span>
          <span className="block text-white/60">Built for the Future.</span>
        </h2>
      </div>
    </>
  )
}

export function EcosystemShowcase() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el || activated) return

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActivated(true)
          io.disconnect()
        }
      },
      { rootMargin: '450px 0px' },
    )
    io.observe(el)

    return () => io.disconnect()
  }, [activated])

  return (
    <div
      ref={hostRef}
      className="w-full"
      style={{
        fontFamily:
          'var(--font-inter), "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      {activated ? (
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
          <ShowcaseBackdrop />
        </CardDeal>
      ) : (
        <section className="relative" style={{ height: 'calc(2.8 * 100svh)' }}>
          <div className="sticky top-0 h-svh overflow-hidden">
            <ShowcaseBackdrop staticMode />
          </div>
          <ul className="sr-only">
            {DEAL_CARDS.map((c, i) => (
              <li key={i}>{c.label}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
