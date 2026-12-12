import Link from 'next/link'
import React from 'react'

import { ObjectivesAccordion } from '@/components/home/ObjectivesAccordion'
import { PageShell } from '@/components/layout/PageShell'
import { Reveal } from '@/components/ui/Reveal'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'

const OBJECTIVES = [
  {
    title: 'Innovation',
    description:
      'Explore new ideas, technologies and approaches, turning them into products and solutions that create practical value.',
  },
  {
    title: 'Global expansion',
    description:
      'Build products, capabilities and relationships with the ambition to serve customers and markets internationally.',
  },
  {
    title: 'Diversification',
    description:
      'Develop across gaming, AI, applications, software and specialised technology sectors to build a resilient and varied ecosystem.',
  },
  {
    title: 'Industry transformation',
    description:
      'Support individuals and organisations in using technology to improve products, services, experiences and operations.',
  },
  {
    title: 'Excellence',
    description:
      'Maintain a strong focus on quality, performance, security, reliability and user experience.',
  },
  {
    title: 'Sustainable growth',
    description:
      'Build long-term capabilities, trusted relationships and a business that can evolve across industries and generations of technology.',
  },
] as const

export const metadata = buildMetadata({
  title: 'About',
  description:
    'About OGS Softwares — company overview, vision, mission, and strategic objectives.',
  pathname: '/about',
})

export default async function AboutPage() {
  const copy = await readCopyDeck()
  const aboutIntro = copy['About Intro'] || ''
  const aboutBody = copy['About'] || ''
  const vision = copy['Vision'] || ''
  const mission = copy['Mission'] || ''
  const peopleTrust = copy['People and Trust'] || ''

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'About', pathname: '/about' },
        ])}
      />

      <section className="mx-auto w-full max-w-[72rem] px-4 pt-14 pb-16 md:px-6 md:pt-20">
        <div className="flex flex-col items-center text-center">
          <div className="ogs-badge">
            <span className="ogs-badge-pill">
              <span className="ogs-badge-dot" aria-hidden="true" />
              <span>About</span>
            </span>
            <span className="ogs-badge-text">Company profile &amp; purpose</span>
          </div>

          <h1 className="ogs-section-title mt-6 max-w-[48.75rem]">
            About OGS Softwares
          </h1>
          <p className="mt-5 max-w-[40rem] text-[1.03125rem] leading-relaxed text-[#52525b]">
            {aboutIntro}
          </p>
        </div>

        <Reveal>
          <div className="ogs-surface-card mt-14 p-8 md:p-12">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#18181b]">
              Company overview
            </h2>
            <p className="mt-4 max-w-[72ch] whitespace-pre-line text-[0.9375rem] leading-[1.7] text-[#52525b]">
              {aboutBody}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal delayMs={0}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="text-xs font-medium text-[#4663ff]">Our vision</span>
              <p className="mt-3 text-[0.96875rem] leading-[1.65] text-[#18181b]">{vision}</p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="text-xs font-medium text-[#4663ff]">Our mission</span>
              <p className="mt-3 text-[0.96875rem] leading-[1.65] text-[#18181b]">{mission}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={80}>
          <div className="mt-16">
            <h2 className="mb-8 text-center text-2xl font-medium tracking-[-0.03em] text-[#18181b]">
              Our objectives
            </h2>
            <ObjectivesAccordion items={OBJECTIVES} />
          </div>
        </Reveal>

        {peopleTrust && (
          <Reveal delayMs={100}>
            <div className="ogs-surface-card mt-12 p-7 text-center md:p-9">
              <h2 className="text-lg font-semibold text-[#18181b]">
                People, trust and relationships
              </h2>
              <p className="mx-auto mt-3 max-w-[68ch] text-[0.90625rem] leading-relaxed text-[#52525b]">
                {peopleTrust}
              </p>
              <div className="mt-7 flex justify-center">
                <Link href="/contact" className="ogs-btn-dark">
                  <span>Contact Us</span>
                  <svg className="ogs-btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </section>
    </PageShell>
  )
}
