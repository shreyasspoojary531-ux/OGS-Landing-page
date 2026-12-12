import type { Metadata } from 'next'
import React from 'react'

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
}

type MetadataInput = {
  title: string
  description?: string | null
  pathname: string
  ogImage?: string | null
  noIndex?: boolean
}

export function buildMetadata({
  title,
  description,
  pathname,
  ogImage,
  noIndex = false,
}: MetadataInput): Metadata {
  const siteUrl = getSiteUrl()
  const canonicalPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  const canonicalUrl = `${siteUrl}${canonicalPath === '/' ? '' : canonicalPath}`
  const resolvedTitle = title.includes('OGS Softwares') ? title : `${title} | OGS Softwares`
  const resolvedDescription =
    description ||
    'OGS Softwares builds games, business software, AI systems, and enterprise projects.'

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: 'OGS Softwares',
      type: 'website',
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  }
}

export function buildOrganizationJsonLd(siteSettings: {
  legalCompanyName?: string | null
  businessEmail?: string | null
  phone?: string | null
  socialLinks?: ReadonlyArray<{ url: string }> | null
} | null) {
  const siteUrl = getSiteUrl()
  const sameAs = (siteSettings?.socialLinks || []).map((s) => s.url).filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteSettings?.legalCompanyName || 'OGS Softwares',
    url: siteUrl,
    ...(siteSettings?.businessEmail ? { email: siteSettings.businessEmail } : {}),
    ...(siteSettings?.phone ? { telephone: siteSettings.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'OGS Softwares',
    url: getSiteUrl(),
  }
}

export function buildBreadcrumbJsonLd(items: ReadonlyArray<{ name: string; pathname: string }>) {
  const siteUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.pathname === '/' ? '' : item.pathname}`,
    })),
  }
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return React.createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: json },
  })
}
