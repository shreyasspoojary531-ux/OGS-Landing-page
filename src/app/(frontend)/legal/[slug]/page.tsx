import { notFound } from 'next/navigation'
import React from 'react'

import { BlockRenderer, type CMSBlock } from '@/components/blocks/BlockRenderer'
import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import ShinyText from '@/components/ui/ShinyText'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.pages
    .filter((p) => p.entry.type === 'legal')
    .map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const page = siteData.pages.find((p) => p.slug === slug && p.entry.type === 'legal')
  if (!page) {
    return buildMetadata({ title: 'Legal document', pathname: `/legal/${slug}` })
  }
  return buildMetadata({
    title: page.entry.seo?.title || page.entry.title,
    description: page.entry.seo?.description || undefined,
    pathname: `/legal/${slug}`,
    ogImage: page.entry.seo?.ogImage?.image,
  })
}

export default async function LegalPage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const page = siteData.pages.find((p) => p.slug === slug && p.entry.type === 'legal')
  const isDev = process.env.NODE_ENV !== 'production'

  if (!page) {
    if (!isDev) {
      notFound()
    }
    return (
      <PageShell>
        <SectionWrapper bordered={false}>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
            Legal: {slug}
          </h1>
          <div className="mt-6">
            <MissingMarker
              item={`Published legal page "${slug}"`}
              target={`content/pages/${slug}.yaml (type: legal)`}
            />
          </div>
        </SectionWrapper>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: page.entry.title, pathname: `/legal/${slug}` },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          <ShinyText
            text={page.entry.title}
            color="#18181b"
            shineColor="#71717a"
            speed={2.2}
            shineWidth={40}
            softness={0.8}
            trigger="loop"
            delay={1.2}
          />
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
