import React from 'react'

import { BlockRenderer, type CMSBlock } from '@/components/blocks/BlockRenderer'
import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export async function generateMetadata() {
  const siteData = await getSiteData()
  const aboutPage = siteData.pages.find((p) => p.slug === 'about' && p.entry.type === 'standard')
  return buildMetadata({
    title: aboutPage?.entry.seo?.title || 'About',
    description:
      aboutPage?.entry.seo?.description ||
      'About OGS Softwares, company vision, mission, and objectives.',
    pathname: '/about',
    ogImage: aboutPage?.entry.seo?.ogImage?.image,
  })
}

export default async function AboutPage() {
  const [siteData, copy] = await Promise.all([getSiteData(), readCopyDeck()])
  const isDev = process.env.NODE_ENV !== 'production'
  const aboutPage = siteData.pages.find((p) => p.slug === 'about' && p.entry.type === 'standard')
  const aboutCopy = copy['About'] || null
  const visionCopy = copy['Vision, Mission and Objectives'] || null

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
        {aboutCopy ? (
          <p className="mt-6 max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
            {aboutCopy}
          </p>
        ) : (
          isDev && (
            <div className="mt-6">
              <MissingMarker item="About page copy" target="content/copy.md -> ## About" />
            </div>
          )
        )}
      </SectionWrapper>

      {(visionCopy || isDev) && (
        <SectionWrapper heading="Vision, mission and objectives">
          {visionCopy ? (
            <p className="max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
              {visionCopy}
            </p>
          ) : (
            <MissingMarker
              item="Vision, mission and objectives"
              target="content/copy.md -> ## Vision, Mission and Objectives"
            />
          )}
        </SectionWrapper>
      )}

      {aboutPage && aboutPage.entry.layout.length > 0 && (
        <SectionWrapper>
          <BlockRenderer
            blocks={aboutPage.entry.layout as ReadonlyArray<CMSBlock>}
            projects={siteData.projects}
            people={siteData.people}
          />
        </SectionWrapper>
      )}
    </PageShell>
  )
}
