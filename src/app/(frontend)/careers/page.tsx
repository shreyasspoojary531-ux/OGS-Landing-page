import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { RecordRow } from '@/components/ui/RecordRow'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Careers',
  description: 'Open roles and career opportunities at OGS Softwares.',
  pathname: '/careers',
})

export default async function CareersPage() {
  const [siteData, copy] = await Promise.all([getSiteData(), readCopyDeck()])
  const isDev = process.env.NODE_ENV !== 'production'
  const careersCopy = copy['Careers'] || null

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Careers', pathname: '/careers' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          Careers
        </h1>
        {careersCopy ? (
          <p className="mt-4 max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
            {careersCopy}
          </p>
        ) : (
          isDev && (
            <div className="mt-4">
              <MissingMarker item="Careers copy" target="content/copy.md -> ## Careers" />
            </div>
          )
        )}
      </SectionWrapper>

      {siteData.jobs.length === 0 ? (
        isDev ? (
          <SectionWrapper>
            <MissingMarker item="Published job listings" target="content/jobs/" />
          </SectionWrapper>
        ) : (
          <SectionWrapper>
            <p className="text-sm text-[var(--color-ink-muted)]">No open positions listed right now.</p>
          </SectionWrapper>
        )
      ) : (
        <SectionWrapper heading="Positions">
          <div>
            {siteData.jobs.map((job) => {
              const meta = [job.entry.department, job.entry.type, job.entry.location]
                .filter(Boolean)
                .join(' / ')
              return (
                <RecordRow
                  key={job.slug}
                  href={`/careers/${job.slug}`}
                  title={job.entry.title}
                  status={job.entry.status}
                  meta={meta || undefined}
                />
              )
            })}
          </div>
        </SectionWrapper>
      )}
    </PageShell>
  )
}
