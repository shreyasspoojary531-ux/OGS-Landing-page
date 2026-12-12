import Link from 'next/link'
import React from 'react'

import { EcosystemShowcase } from '@/components/home/EcosystemShowcase'
import { ObjectivesAccordion } from '@/components/home/ObjectivesAccordion'
import { Reveal } from '@/components/ui/Reveal'
import type { CopyDeck } from '@/lib/copy'

type HomepageSectionsProps = {
  copy: CopyDeck
}

const STRATEGIC_OBJECTIVES = [
  {
    title: 'Innovation',
    description:
      'Continuously explore ideas and technologies and turn promising concepts into useful products and solutions.',
  },
  {
    title: 'Global Expansion',
    description:
      'Build capabilities and products with the ambition to serve international customers and markets.',
  },
  {
    title: 'Diversification',
    description:
      'Expand across gaming, AI, applications, software and industry-specific technology.',
  },
  {
    title: 'Industry Transformation',
    description:
      'Help individuals and businesses use technology to improve experiences, operations and opportunities.',
  },
  {
    title: 'Excellence',
    description:
      'Prioritise quality, performance, security, reliability and user experience.',
  },
  {
    title: 'Long-Term Growth',
    description:
      'Build a sustainable organisation, strong relationships and a lasting presence across technology sectors.',
  },
] as const

const AUDIENCES = [
  'Gamers and digital entertainment users.',
  'Individuals and everyday technology users.',
  'Startups, entrepreneurs and growing businesses.',
  'Established companies and organisations.',
  'Core industries and specialised niche industries.',
  'Technology collaborators, developers and creative talent.',
] as const

export function HomepageSections({ copy }: HomepageSectionsProps) {
  const introBody = copy['Homepage'] || ''
  const whatWeBuildIntro =
    copy['What We Build Intro'] ||
    'Our current work is focused on three broad areas, with room to expand into new technologies and industries as opportunities develop.'
  const gamingCopy = copy['Gaming and Game Development'] || ''
  const softwareCopy = copy['Applications and Business Software'] || ''
  const aiCopy = copy['AI and Emerging Technologies'] || ''
  const whoWeServeIntro = copy['Who We Serve Intro'] || ''
  const whoWeServeNote = copy['Who We Serve Note'] || ''
  const vision = copy['Vision'] || ''
  const mission = copy['Mission'] || ''
  const peopleTrust = copy['People and Trust'] || ''
  const closingCopy =
    copy['Closing CTA Copy'] ||
    'Whether you are exploring a product idea, looking for a technology solution or interested in collaborating, connect with OGS Softwares.'

  return (
    <>
      {/* 1. What We Build — 3 sculpted porcelain cards (Image 1) */}
      <section id="what-we-build" className="mx-auto w-full max-w-[1152px] px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="ogs-badge">
              <span className="ogs-badge-pill">
                <span className="ogs-badge-dot" aria-hidden="true" />
                <span>What We Build</span>
              </span>
              <span className="ogs-badge-text">Three core focus areas</span>
            </div>

            <h2 className="ogs-section-title mt-6 max-w-[780px]">
              One Technology Ecosystem.
              <br />
              Multiple Possibilities.
            </h2>
            <p className="mt-4 max-w-[580px] text-[15.5px] leading-relaxed text-[#52525b]">
              {whatWeBuildIntro}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <Reveal delayMs={0}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="ogs-icon-bevel" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 3.2L11.4 7.6L15.8 9L11.4 10.4L10 14.8L8.6 10.4L4.2 9L8.6 7.6L10 3.2Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="15" cy="4.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <h3 className="mt-7 text-[18px] font-medium tracking-[-0.02em] text-[#18181b]">
                Gaming and Game Development
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525b]">{gamingCopy}</p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="ogs-icon-bevel" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.5 13.5L8 9L11 12L16.5 6.5M16.5 6.5H12.5M16.5 6.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-7 text-[18px] font-medium tracking-[-0.02em] text-[#18181b]">
                Applications and Business Software
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525b]">{softwareCopy}</p>
            </div>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="ogs-icon-bevel" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 3L15.5 5.4V9.8C15.5 13.2 13.1 16 10 17C6.9 16 4.5 13.2 4.5 9.8V5.4L10 3Z"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.8 10L9.4 11.6L12.6 8.4"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="mt-7 text-[18px] font-medium tracking-[-0.02em] text-[#18181b]">
                AI and Emerging Technologies
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#52525b]">{aiCopy}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Company Introduction & Audience */}
      <section id="introduction" className="mx-auto w-full max-w-[1152px] px-4 py-16 md:px-6 md:py-24">
        <Reveal>
          <div className="ogs-surface-card p-8 md:p-12">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="space-y-4 md:col-span-5">
                <div className="ogs-badge">
                  <span className="ogs-badge-pill">
                    <span className="ogs-badge-dot" aria-hidden="true" />
                    <span>About OGS</span>
                  </span>
                  <span className="ogs-badge-text">Company overview</span>
                </div>
                <h2 className="text-2xl font-medium tracking-[-0.03em] text-[#18181b] md:text-3xl">
                  Technology Built Around People, Possibilities and Progress.
                </h2>
              </div>
              <div className="md:col-span-7">
                <p className="whitespace-pre-line text-[15px] leading-[1.7] text-[#52525b]">
                  {introBody}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Scroll-Dealt Interactive Ecosystem Cards */}
      <EcosystemShowcase />

      {/* 4. Who We Serve */}
      <section id="who-we-serve" className="mx-auto w-full max-w-[1152px] px-4 py-16 md:px-6 md:py-24">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="ogs-badge">
              <span className="ogs-badge-pill">
                <span className="ogs-badge-dot" aria-hidden="true" />
                <span>Who We Serve</span>
              </span>
              <span className="ogs-badge-text">Broad, purpose-built reach</span>
            </div>
            <h2 className="ogs-section-title mt-6 max-w-[780px]">
              Technology for Different People,
              <br />
              Needs and Industries.
            </h2>
            <p className="mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-[#52525b]">
              {whoWeServeIntro}
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((item, idx) => (
            <li key={item}>
              <Reveal delayMs={idx * 45} className="h-full">
                <div className="ogs-accordion-item flex h-full items-center gap-3.5 px-5 py-4 text-[14.5px] font-medium text-[#18181b]">
                  <span className="ogs-accordion-num" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        {whoWeServeNote && (
          <Reveal delayMs={120}>
            <p className="mt-6 text-center text-[13.5px] text-[#71717a]">{whoWeServeNote}</p>
          </Reveal>
        )}
      </section>

      {/* 4. Purpose: Vision, Mission & Interactive Objectives Accordion (Image 3) */}
      <section id="vision" className="mx-auto w-full max-w-[1152px] px-4 py-16 md:px-6 md:py-28">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="ogs-badge">
              <span className="ogs-badge-pill">
                <span className="ogs-badge-dot" aria-hidden="true" />
                <span>Objectives</span>
              </span>
              <span className="ogs-badge-text">Vision, mission &amp; six pillars</span>
            </div>
            <h2 className="ogs-section-title mt-6 max-w-[740px]">
              Purpose &amp; strategic direction.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delayMs={0}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="text-xs font-medium text-[#4663ff]">Our Vision</span>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#18181b]">{vision}</p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="ogs-surface-card ogs-surface-card--interactive h-full p-7 md:p-8">
              <span className="text-xs font-medium text-[#4663ff]">Our Mission</span>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#18181b]">{mission}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={80}>
          <div className="mt-12">
            <ObjectivesAccordion items={STRATEGIC_OBJECTIVES} />
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 flex flex-col items-center gap-2 text-center">
            <p className="text-[14.5px] text-[#52525b]">Have any other questions?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[#18181b] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#4663ff]"
            >
              <span>Contact us</span>
              <span className="ogs-circle-arrow" aria-hidden="true">
                <svg className="h-3 w-3" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2.5 7H11.5M8 3.5L11.5 7L8 10.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </Reveal>

        {peopleTrust && (
          <Reveal delayMs={120}>
            <p className="mx-auto mt-10 max-w-[680px] text-center text-[14px] leading-relaxed text-[#71717a]">
              {peopleTrust}
            </p>
          </Reveal>
        )}
      </section>

      {/* 5. Grid-Framed Closing CTA (Image 2) */}
      <section id="connect" className="ogs-closing-band">
        <div className="ogs-closing-grid" aria-hidden="true" />
        <Reveal>
          <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center text-center">
            <h2 className="ogs-section-title">
              Ideas Become Possibilities
              <br />
              When We Build Together.
            </h2>
            <p className="mt-4 max-w-[500px] text-[15.5px] leading-relaxed text-[#52525b]">
              {closingCopy}
            </p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
              <Link href="/contact" className="ogs-btn-dark">
                <span>Get in Touch</span>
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
              <Link href="/about" className="ogs-btn-light">
                About OGS Softwares
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
