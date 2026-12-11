import { notFound } from 'next/navigation'
import React from 'react'

import { MarkdocContent } from '@/components/content/MarkdocContent'
import { PageShell } from '@/components/layout/PageShell'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { getContentReader } from '@/lib/reader'
import { buildBreadcrumbJsonLd, buildMetadata, getSiteUrl, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const siteData = await getSiteData()
  return siteData.news.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const article = siteData.news.find((n) => n.slug === slug)
  if (!article) {
    return buildMetadata({ title: 'Article not found', pathname: `/news/${slug}` })
  }
  return buildMetadata({
    title: article.entry.title,
    pathname: `/news/${slug}`,
    ogImage: article.entry.cover?.image,
  })
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params
  const siteData = await getSiteData()
  const article = siteData.news.find((n) => n.slug === slug)

  if (!article) {
    notFound()
  }

  const reader = getContentReader()
  const fullEntry = await reader.collections.news.read(slug)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.entry.title,
    datePublished: article.entry.date,
    url: `${getSiteUrl()}/news/${slug}`,
    ...(article.entry.cover?.image
      ? { image: [`${getSiteUrl()}${article.entry.cover.image}`] }
      : {}),
    publisher: {
      '@type': 'Organization',
      name: siteData.siteSettings?.legalCompanyName || 'OGS Softwares',
    },
  }

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'News', pathname: '/news' },
          { name: article.entry.title, pathname: `/news/${slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd} />

      <SectionWrapper bordered={false}>
        <div className="mb-4 text-xs text-[var(--color-ink-muted)]">
          <SiteLink href="/news" variant="nav">
            News
          </SiteLink>
        </div>
        <time
          dateTime={article.entry.date}
          className="text-xs text-[var(--color-ink-muted)]"
        >
          {article.entry.date}
        </time>
        <h1 className="mt-2 max-w-[30ch] text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          {article.entry.title}
        </h1>
        {article.entry.cover?.image && (
          <div className="mt-8">
            <MediaFrame
              src={article.entry.cover.image}
              alt={article.entry.cover.alt || article.entry.title}
            />
          </div>
        )}
      </SectionWrapper>

      {fullEntry?.body && (
        <SectionWrapper>
          <div className="max-w-[68ch]">
            <MarkdocContent source={fullEntry.body} />
          </div>
        </SectionWrapper>
      )}
    </PageShell>
  )
}
