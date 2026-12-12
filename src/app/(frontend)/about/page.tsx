import Link from 'next/link'
import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import ShinyText from '@/components/ui/ShinyText'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

const OBJECTIVES = [
  {
    code: '01',
    title: 'Innovation',
    description:
      'Explore new ideas, technologies and approaches, turning them into products and solutions that create practical value.',
  },
  {
    code: '02',
    title: 'Global expansion',
    description:
      'Build products, capabilities and relationships with the ambition to serve customers and markets internationally.',
  },
  {
    code: '03',
    title: 'Diversification',
    description:
      'Develop across gaming, AI, applications, software and specialised technology sectors to build a resilient and varied ecosystem.',
  },
  {
    code: '04',
    title: 'Industry transformation',
    description:
      'Support individuals and organisations in using technology to improve products, services, experiences and operations.',
  },
  {
    code: '05',
    title: 'Excellence',
    description:
      'Maintain a strong focus on quality, performance, security, reliability and user experience.',
  },
  {
    code: '06',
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
  const [copy, siteData] = await Promise.all([readCopyDeck(), getSiteData()])
  const settings = siteData.siteSettings

  const aboutIntro = copy['About Intro'] || ''
  const aboutBody = copy['About'] || ''
  const vision = copy['Vision'] || ''
  const mission = copy['Mission'] || ''
  const peopleTrust = copy['People and Trust'] || ''

  const targetCount = settings?.annualProjectTarget ?? 50
  const targetYear = settings?.annualTargetYear ?? 2027

  const profileRows = [
    {
      label: 'Legal entity',
      value: settings?.legalCompanyName || 'OGS Softwares PVT LTD',
    },
    {
      label: 'Current priority',
      value: 'Gaming and game development',
    },
    {
      label: 'Annual target',
      value: `${targetCount}+ projects by Mar ${targetYear}`,
    },
    ...(settings?.publicLocation
      ? [{ label: 'Location', value: settings.publicLocation }]
      : []),
  ]

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'About', pathname: '/about' },
        ])}
      />

      <article className="mx-auto w-full max-w-[72rem] px-4 pt-10 pb-20 md:px-6 md:pt-14 md:pb-24">
        {/* 1. Asymmetric Editorial Header & Verified Corporate Index */}
        <header className="grid gap-10 pb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[0.875rem] font-medium text-[#2f47cc]">
              Company profile
            </p>
            <h1 className="mt-3 text-[2.25rem] font-medium leading-[1.06] tracking-[-0.03em] text-[#18181b] md:text-[3.125rem]">
              <ShinyText
                text="About OGS Softwares"
                color="#18181b"
                shineColor="#71717a"
                speed={2.2}
                shineWidth={40}
                softness={0.8}
                trigger="loop"
                delay={1.2}
              />
            </h1>
            {aboutIntro && (
              <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-[1.6] text-[#52525b]">
                {aboutIntro}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[0.75rem] border border-black/[0.08] bg-white">
              <div className="border-b border-black/[0.06] bg-[#f4f4f5]/60 px-5 py-3">
                <p className="text-[0.8125rem] font-medium text-[#18181b]">
                  Company index
                </p>
              </div>
              <dl className="divide-y divide-black/[0.06]">
                {profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5 text-[0.875rem]"
                  >
                    <dt className="shrink-0 text-[#71717a]">{row.label}</dt>
                    <dd className="text-right font-medium tabular-nums text-[#18181b]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </header>

        {/* 2. Company Overview — Two-Column Prose Layout */}
        <section
          aria-labelledby="about-overview-heading"
          className="grid gap-6 border-t border-black/[0.08] py-12 lg:grid-cols-12 lg:gap-12 lg:py-14"
        >
          <div className="lg:col-span-4">
            <h2
              id="about-overview-heading"
              className="text-[1.375rem] font-medium tracking-[-0.02em] text-[#18181b]"
            >
              Company overview
            </h2>
            <p className="mt-2 text-[0.875rem] text-[#71717a]">
              Scope and long-term direction
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-[66ch] whitespace-pre-line text-[0.9375rem] leading-[1.7] text-[#3f3f46]">
              {aboutBody}
            </p>
          </div>
        </section>

        {/* 3. Vision & Mission — Split Hairline Sheet */}
        <section
          aria-label="Vision and mission"
          className="overflow-hidden rounded-[0.875rem] border border-black/[0.08] bg-white"
        >
          <div className="grid divide-y divide-black/[0.08] md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-6 md:p-8">
              <h2 className="text-[1.0625rem] font-medium text-[#18181b]">
                Our vision
              </h2>
              <ScrollReveal
                as="p"
                mode="scrub"
                effect="fade"
                splitBy="words"
                highlightColor="#2f47cc"
                baseOpacity={0.22}
                baseRotation={0}
                enableBlur={false}
                stagger={0.025}
                wordAnimationEnd="center 65%"
                containerClassName="mt-3 max-w-[50ch]"
                textClassName="text-[0.9375rem] font-normal leading-[1.68] text-[#52525b]"
              >
                {vision}
              </ScrollReveal>
            </div>

            <div className="p-6 md:p-8">
              <h2 className="text-[1.0625rem] font-medium text-[#18181b]">
                Our mission
              </h2>
              <ScrollReveal
                as="p"
                mode="scrub"
                effect="fade"
                splitBy="words"
                highlightColor="#2f47cc"
                baseOpacity={0.22}
                baseRotation={0}
                enableBlur={false}
                stagger={0.025}
                wordAnimationEnd="center 65%"
                containerClassName="mt-3 max-w-[50ch]"
                textClassName="text-[0.9375rem] font-normal leading-[1.68] text-[#52525b]"
              >
                {mission}
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 4. Strategic Objectives — Open 3x2 Architectural Ledger (Zero FAQ Toggles) */}
        <section aria-labelledby="about-objectives-heading" className="pt-14 md:pt-16">
          <div className="max-w-[58ch]">
            <p className="text-[0.875rem] font-medium text-[#2f47cc]">
              Strategic objectives
            </p>
            <ScrollReveal
              id="about-objectives-heading"
              mode="enter"
              effect="rise"
              splitBy="words"
              duration={0.48}
              stagger={0.045}
              baseOpacity={0.1}
              baseRotation={0}
              blurStrength={2}
              containerClassName="mt-2"
              textClassName="text-[1.75rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#18181b] md:text-[2.125rem]"
            >
              Operating principles
            </ScrollReveal>
            <p className="mt-3 text-[0.9375rem] leading-[1.6] text-[#52525b]">
              Six priorities guiding product execution, sector diversification and international capability.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[0.875rem] border border-black/[0.08] bg-black/[0.08]">
            <ol className="grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-3">
              {OBJECTIVES.map((item) => (
                <li
                  key={item.code}
                  className="flex flex-col justify-between gap-6 bg-white p-6 transition-colors duration-150 hover:bg-[#fafafa] md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-code text-[0.75rem] font-medium text-[#71717a]">
                      {item.code}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[1.0625rem] font-medium tracking-[-0.01em] text-[#18181b]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.90625rem] leading-[1.6] text-[#52525b]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. People, Trust & Closing Action */}
        {peopleTrust && (
          <section
            aria-labelledby="about-people-heading"
            className="mt-14 flex flex-col gap-6 border-t border-black/[0.08] pt-12 md:mt-16 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-[60ch]">
              <h2
                id="about-people-heading"
                className="text-[1.375rem] font-medium tracking-[-0.02em] text-[#18181b]"
              >
                People, trust and relationships
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-[1.68] text-[#52525b]">
                {peopleTrust}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="group inline-flex h-[2.75rem] items-center justify-center gap-2 rounded-[0.625rem] bg-[#18181b] px-5 text-[0.90625rem] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,transform] duration-150 hover:bg-[#27272a] active:scale-[0.98]"
              >
                <span>Contact Us</span>
                <svg
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </section>
        )}
      </article>
    </PageShell>
  )
}
