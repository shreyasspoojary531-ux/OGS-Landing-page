import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { RecordRow } from '@/components/ui/RecordRow'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'News',
  description: 'Announcements and updates from OGS Softwares.',
  pathname: '/news',
})

export default async function NewsPage() {
  const siteData = await getSiteData()
  const isDev = process.env.NODE_ENV !== 'production'

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'News', pathname: '/news' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          News
        </h1>
      </SectionWrapper>

      {siteData.news.length === 0 ? (
        isDev ? (
          <SectionWrapper>
            <MissingMarker item="Published news articles" target="content/news/" />
          </SectionWrapper>
        ) : (
          <SectionWrapper>
            <p className="text-sm text-[var(--color-ink-muted)]">No published news items yet.</p>
          </SectionWrapper>
        )
      ) : (
        <SectionWrapper>
          <div>
            {siteData.news.map((item) => (
              <RecordRow
                key={item.slug}
                href={`/news/${item.slug}`}
                title={item.entry.title}
                meta={item.entry.date}
              />
            ))}
          </div>
        </SectionWrapper>
      )}
    </PageShell>
  )
}
