'use client'

import dynamic from 'next/dynamic'
import React, { useEffect, useRef, useState } from 'react'

const EcosystemShowcase = dynamic(
  () => import('@/components/home/EcosystemShowcase').then((mod) => mod.EcosystemShowcase),
  { ssr: false },
)

const TOP_EASED_BLEND =
  'linear-gradient(180deg, #fafafa 0%, #f2f5fe 16%, rgba(220, 230, 255, 0.92) 32%, rgba(148, 176, 255, 0.68) 50%, rgba(47, 99, 255, 0.34) 68%, rgba(12, 34, 118, 0.12) 84%, rgba(4, 10, 38, 0) 100%)'

const BOTTOM_EASED_BLEND =
  'linear-gradient(180deg, rgba(4, 10, 38, 0) 0%, rgba(8, 22, 82, 0.04) 10%, rgba(28, 66, 200, 0.14) 24%, rgba(112, 146, 255, 0.34) 40%, rgba(196, 212, 255, 0.62) 56%, rgba(235, 240, 255, 0.85) 72%, rgba(248, 249, 253, 0.96) 86%, #fafafa 100%)'

export function EcosystemShowcaseLazy() {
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
      { rootMargin: '500px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [activated])

  if (activated) {
    return <EcosystemShowcase />
  }

  return (
    <div ref={hostRef} className="w-full">
      <section className="relative" style={{ height: 'calc(2.8 * 100svh)' }}>
        <div className="sticky top-0 h-svh overflow-hidden">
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
            className="pointer-events-none absolute inset-x-0 top-0 h-[42svh]"
            style={{ background: TOP_EASED_BLEND }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[30svh]"
            style={{ background: BOTTOM_EASED_BLEND, opacity: 0.4 }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pt-[14svh] pb-[4svh] text-center text-white">
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-balance">
              <span className="block">Four Core Pillars.</span>
              <span className="block text-white/60">Built for the Future.</span>
            </h2>
          </div>
        </div>
      </section>
    </div>
  )
}
