import React from 'react'

import { BlockRenderer, type CMSBlock } from '@/components/blocks/BlockRenderer'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Partnerships',
  description: 'Business partnerships, enterprise, and government project enquiries.',
  pathname: '/partnerships',
})

export default async function PartnershipsPage() {
  const [siteData, copy] = await Promise.all([getSiteData(), readCopyDeck()])
  const isDev = process.env.NODE_ENV !== 'production'
  const partnershipsCopy = copy['Partnerships'] || null
  const partnershipsPage = siteData.pages.find(
    (p) => p.slug === 'partnerships' && p.entry.type === 'standard',
  )

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Partnerships', pathname: '/partnerships' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          Partnerships
        </h1>
        {partnershipsCopy ? (
          <p className="mt-4 max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
            {partnershipsCopy}
          </p>
        ) : (
          isDev && (
            <div className="mt-4">
              <MissingMarker
                item="Partnerships overview copy"
                target="content/copy.md -> ## Partnerships"
              />
            </div>
          )
        )}
      </SectionWrapper>

      {partnershipsPage && partnershipsPage.entry.layout.length > 0 && (
        <SectionWrapper>
          <BlockRenderer
            blocks={partnershipsPage.entry.layout as ReadonlyArray<CMSBlock>}
            projects={siteData.projects}
            people={siteData.people}
          />
        </SectionWrapper>
      )}

      <SectionWrapper heading="Partnership enquiry">
        <EnquiryForm
          defaultType="partnership"
          turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        />
      </SectionWrapper>
    </PageShell>
  )
}
