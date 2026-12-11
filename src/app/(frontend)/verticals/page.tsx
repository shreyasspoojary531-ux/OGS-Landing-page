import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { RecordRow } from '@/components/ui/RecordRow'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Business Verticals',
  description: 'Operating verticals of OGS Softwares.',
  pathname: '/verticals',
})

export default async function VerticalsPage() {
  const siteData = await getSiteData()

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Verticals', pathname: '/verticals' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          Business verticals
        </h1>
        <p className="mt-4 max-w-[68ch] text-base text-[var(--color-ink-muted)]">
          OGS Softwares operates across gaming, software applications, AI systems, and enterprise
          and government engagements.
        </p>
      </SectionWrapper>

      <SectionWrapper>
        <div>
          {siteData.verticals.map((v) => {
            const meta = v.entry.hasRoadmap ? 'Roadmap available' : undefined
            return (
              <RecordRow
                key={v.slug}
                href={`/verticals/${v.slug}`}
                title={v.entry.name}
                summary={v.entry.summary}
                status={v.entry.status}
                meta={meta}
              />
            )
          })}
        </div>
      </SectionWrapper>
    </PageShell>
  )
}
