import React from 'react'

import { Button } from '@/components/ui/Button'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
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
  const introHeading =
    copy['Homepage Introduction Heading'] ||
    'Technology Built Around People, Possibilities and Progress.'
  const introBody = copy['Homepage'] || ''
  const whatWeBuildHeading =
    copy['What We Build Heading'] || 'One Technology Ecosystem. Multiple Possibilities.'
  const whatWeBuildIntro =
    copy['What We Build Intro'] ||
    'Our current work is focused on three broad areas, with room to expand into new technologies and industries as opportunities develop.'
  const gamingCopy = copy['Gaming and Game Development'] || ''
  const softwareCopy = copy['Applications and Business Software'] || ''
  const aiCopy = copy['AI and Emerging Technologies'] || ''
  const whoWeServeHeading =
    copy['Who We Serve Heading'] ||
    'Technology for Different People, Needs and Industries.'
  const whoWeServeIntro = copy['Who We Serve Intro'] || ''
  const whoWeServeNote = copy['Who We Serve Note'] || ''
  const vision = copy['Vision'] || ''
  const mission = copy['Mission'] || ''
  const peopleTrust = copy['People and Trust'] || ''
  const closingHeading =
    copy['Closing CTA Heading'] ||
    'Ideas Become Possibilities When We Build Together.'
  const closingCopy = copy['Closing CTA Copy'] || ''

  return (
    <>
      <SectionWrapper id="introduction">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)] md:text-3xl">
              {introHeading}
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="max-w-[68ch] whitespace-pre-line text-base leading-relaxed text-[var(--color-ink-muted)]">
              {introBody}
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="what-we-build" heading={whatWeBuildHeading}>
        <p className="mb-10 max-w-[68ch] text-base text-[var(--color-ink-muted)]">
          {whatWeBuildIntro}
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#3b55e6]">Primary focus</span>
              <span className="font-code text-xs text-[var(--color-ink-muted)]">OG-001–050</span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">
              Gaming and Game Development
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {gamingCopy}
            </p>
          </div>

          <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--color-ink-muted)]">
                Second priority
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">
              Applications and Business Software
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {softwareCopy}
            </p>
          </div>

          <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--color-ink-muted)]">
                Strategic stream
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">
              AI and Emerging Technologies
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {aiCopy}
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="who-we-serve" heading={whoWeServeHeading}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <p className="max-w-[68ch] text-base leading-relaxed text-[var(--color-ink-muted)]">
              {whoWeServeIntro}
            </p>
            {whoWeServeNote && (
              <p className="max-w-[68ch] text-sm text-[var(--color-ink-muted)]">
                {whoWeServeNote}
              </p>
            )}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 md:col-span-7">
            {AUDIENCES.map((item) => (
              <li
                key={item}
                className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-ink)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      <SectionWrapper id="vision" heading="Vision, mission and objectives">
        <div className="space-y-12">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="text-xs font-medium text-[var(--color-ink-muted)]">Vision</h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink)]">
                {vision}
              </p>
            </div>
            <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="text-xs font-medium text-[var(--color-ink-muted)]">Mission</h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink)]">
                {mission}
              </p>
            </div>
          </div>

          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STRATEGIC_OBJECTIVES.map((obj) => (
              <div
                key={obj.title}
                className="border-t border-[var(--color-border)] pt-4"
              >
                <dt className="text-base font-semibold text-[var(--color-ink)]">
                  {obj.title}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {obj.description}
                </dd>
              </div>
            ))}
          </dl>

          {peopleTrust && (
            <div className="border-t border-[var(--color-border)] pt-8">
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                People, trust and relationships
              </h3>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {peopleTrust}
              </p>
            </div>
          )}
        </div>
      </SectionWrapper>

      <SectionWrapper id="connect">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)] md:text-3xl">
              {closingHeading}
            </h2>
            <p className="max-w-[62ch] text-base text-[var(--color-ink-muted)]">
              {closingCopy}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              Get in Touch
            </Button>
            <Button href="/about" variant="secondary">
              About OGS Softwares
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
