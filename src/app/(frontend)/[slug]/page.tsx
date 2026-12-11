import { notFound } from 'next/navigation'
import React from 'react'

import { BlockRenderer, type CMSBlock } from '@/components/blocks/BlockRenderer'
import { PageShell } from '@/components/layout/PageShell'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

const RESERVED_SLUGS = new Set([
  'about',
  'leadership',
  'verticals',
  'projects',
  'partnerships',
  'careers',
  'news',
  'contact',
  'home',
])

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.pages
    .filter((p) => p.entry.type === 'standard' && !RESERVED_SLUGS.has(p.slug))
    .map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const page = siteData.pages.find(
    (p) => p.slug === slug && p.entry.type === 'standard' && !RESERVED_SLUGS.has(p.slug),
  )
  if (!page) {
    return buildMetadata({ title: 'Page not found', pathname: `/${slug}` })
  }
  return buildMetadata({
    title: page.entry.seo?.title || page.entry.title,
    description: page.entry.seo?.description || undefined,
    pathname: `/${slug}`,
    ogImage: page.entry.seo?.ogImage?.image,
  })
}

export default async function DynamicStandardPage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const page = siteData.pages.find(
    (p) => p.slug === slug && p.entry.type === 'standard' && !RESERVED_SLUGS.has(p.slug),
  )

  if (!page) {
    notFound()
  }

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: page.entry.title, pathname: `/${slug}` },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          {page.entry.title}
        </h1>
      </SectionWrapper>
      {page.entry.layout.length > 0 && (
        <SectionWrapper>
          <BlockRenderer
            blocks={page.entry.layout as ReadonlyArray<CMSBlock>}
            projects={siteData.projects}
            people={siteData.people}
          />
        </SectionWrapper>
      )}
    </PageShell>
  )
}
