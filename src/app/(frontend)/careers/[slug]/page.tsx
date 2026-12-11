import { notFound } from 'next/navigation'
import React from 'react'

import { MarkdocContent } from '@/components/content/MarkdocContent'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { PageShell } from '@/components/layout/PageShell'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { getContentReader } from '@/lib/reader'
import { buildBreadcrumbJsonLd, buildMetadata, getSiteUrl, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.jobs.map((j) => ({ slug: j.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const job = siteData.jobs.find((j) => j.slug === slug)
  if (!job) {
    return buildMetadata({ title: 'Role not found', pathname: `/careers/${slug}` })
  }
  return buildMetadata({
    title: job.entry.title,
    pathname: `/careers/${slug}`,
  })
}

export default async function JobDetailPage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const job = siteData.jobs.find((j) => j.slug === slug)

  if (!job) {
    notFound()
  }

  const reader = getContentReader()
  const fullEntry = await reader.collections.jobs.read(slug)

  const jobJsonLd =
    job.entry.status === 'open'
      ? {
          '@context': 'https://schema.org',
          '@type': 'JobPosting',
          title: job.entry.title,
          employmentType: job.entry.type.toUpperCase().replace('-', '_'),
          url: `${getSiteUrl()}/careers/${slug}`,
          ...(job.entry.publishDate ? { datePosted: job.entry.publishDate } : {}),
          ...(job.entry.location
            ? {
                jobLocation: {
                  '@type': 'Place',
                  address: job.entry.location,
                },
              }
            : {}),
          hiringOrganization: {
            '@type': 'Organization',
            name: siteData.siteSettings?.legalCompanyName || 'OGS Softwares',
            sameAs: getSiteUrl(),
          },
        }
      : null

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Careers', pathname: '/careers' },
          { name: job.entry.title, pathname: `/careers/${slug}` },
        ])}
      />
      {jobJsonLd && <JsonLd data={jobJsonLd} />}

      <SectionWrapper bordered={false}>
        <div className="mb-4 text-xs text-[var(--color-ink-muted)]">
          <SiteLink href="/careers" variant="nav">
            Careers
          </SiteLink>
        </div>
        <div className="space-y-3">
          <StatusLabel status={job.entry.status} />
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            {job.entry.title}
          </h1>
          <p className="text-sm text-[var(--color-ink-muted)]">
            {[job.entry.department, job.entry.type, job.entry.location]
              .filter(Boolean)
              .join(' / ')}
          </p>
        </div>
      </SectionWrapper>

      {fullEntry?.description && (
        <SectionWrapper heading="Role description">
          <div className="max-w-[68ch]">
            <MarkdocContent source={fullEntry.description} />
          </div>
          {job.entry.applyMethod && (
            <p className="mt-6 text-sm text-[var(--color-ink)]">
              How to apply: {job.entry.applyMethod}
            </p>
          )}
        </SectionWrapper>
      )}

      {job.entry.status === 'open' && (
        <SectionWrapper heading="Apply for this role">
          <EnquiryForm
            defaultType="careers"
            turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
          />
        </SectionWrapper>
      )}
    </PageShell>
  )
}
