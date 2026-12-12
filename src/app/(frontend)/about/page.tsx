import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { Button } from '@/components/ui/Button'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'

const OBJECTIVES = [
  {
    title: '1. Innovation',
    description:
      'Explore new ideas, technologies and approaches, turning them into products and solutions that create practical value.',
  },
  {
    title: '2. Global expansion',
    description:
      'Build products, capabilities and relationships with the ambition to serve customers and markets internationally.',
  },
  {
    title: '3. Diversification',
    description:
      'Develop across gaming, AI, applications, software and specialised technology sectors to build a resilient and varied ecosystem.',
  },
  {
    title: '4. Industry transformation',
    description:
      'Support individuals and organisations in using technology to improve products, services, experiences and operations.',
  },
  {
    title: '5. Excellence',
    description:
      'Maintain a strong focus on quality, performance, security, reliability and user experience.',
  },
  {
    title: '6. Sustainable growth',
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

      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          About OGS Softwares
        </h1>
        <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-[var(--color-ink-muted)]">
          {aboutIntro}
        </p>
      </SectionWrapper>

      <SectionWrapper heading="Company overview">
        <p className="max-w-[68ch] whitespace-pre-line text-base leading-relaxed text-[var(--color-ink-muted)]">
          {aboutBody}
        </p>
      </SectionWrapper>

      <SectionWrapper heading="Our vision and mission">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <h3 className="text-xs font-medium text-[var(--color-ink-muted)]">Our vision</h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink)]">{vision}</p>
          </div>
          <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <h3 className="text-xs font-medium text-[var(--color-ink-muted)]">Our mission</h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink)]">{mission}</p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper heading="Our objectives">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OBJECTIVES.map((obj) => (
            <div key={obj.title} className="border-t border-[var(--color-border)] pt-4">
              <dt className="text-base font-semibold text-[var(--color-ink)]">{obj.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {obj.description}
              </dd>
            </div>
          ))}
        </dl>

        {peopleTrust && (
          <div className="mt-10 border-t border-[var(--color-border)] pt-8">
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">
              People, trust and relationships
            </h3>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {peopleTrust}
            </p>
          </div>
        )}

        <div className="mt-10">
          <Button href="/contact" variant="primary">
            Contact Us
          </Button>
        </div>
      </SectionWrapper>
    </PageShell>
  )
}
