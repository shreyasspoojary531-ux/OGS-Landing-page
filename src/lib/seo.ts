import type { Metadata } from 'next'
import React from 'react'

export const DEFAULT_KEYWORDS = [
  'OGS Softwares',
  'OGS Softwares PVT LTD',
  'game development',
  'YouTube Playables',
  'Android games',
  'business software',
  'B2B SaaS',
  'AI software solutions',
  'custom software development',
  'enterprise technology',
]

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
}

type MetadataInput = {
  title: string
  description?: string | null
  pathname: string
  ogImage?: string | null
  noIndex?: boolean
  keywords?: string[]
  type?: 'website' | 'article'
}

export function buildMetadata({
  title,
  description,
  pathname,
  ogImage,
  noIndex = false,
  keywords,
  type = 'website',
}: MetadataInput): Metadata {
  const siteUrl = getSiteUrl()
  const canonicalPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  const canonicalUrl = `${siteUrl}${canonicalPath === '/' ? '' : canonicalPath}`
  const resolvedTitle = title.includes('OGS Softwares') ? title : `${title} | OGS Softwares`
  const resolvedDescription =
    description ||
    'OGS Softwares builds games, business software, AI systems, and enterprise projects.'

  return {
    title: {
      absolute: resolvedTitle,
    },
    description: resolvedDescription,
    keywords: keywords ? Array.from(new Set([...keywords, ...DEFAULT_KEYWORDS])) : DEFAULT_KEYWORDS,
    authors: [{ name: 'OGS Softwares' }],
    creator: 'OGS Softwares',
    publisher: 'OGS Softwares PVT LTD',
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: 'OGS Softwares',
      locale: 'en_US',
      type,
      ...(ogImage ? { images: [{ url: ogImage, alt: resolvedTitle }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  }
}

function parsePublicLocation(location?: string | null) {
  if (!location) return undefined
  const parts = location
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean)
  if (parts.length === 0) return undefined
  return {
    '@type': 'PostalAddress',
    ...(parts[0] ? { addressLocality: parts[0] } : {}),
    ...(parts[1] ? { addressRegion: parts[1] } : {}),
    ...(parts[2] ? { addressCountry: parts[2] } : {}),
  }
}

export function buildOrganizationJsonLd(
  siteSettings: {
    legalCompanyName?: string | null
    publicLocation?: string | null
    businessEmail?: string | null
    phone?: string | null
    socialLinks?: ReadonlyArray<{ url: string }> | null
  } | null,
  logoPath?: string | null,
) {
  const siteUrl = getSiteUrl()
  const sameAs = (siteSettings?.socialLinks || []).map((s) => s.url).filter(Boolean)
  const address = parsePublicLocation(siteSettings?.publicLocation)
  const resolvedLogo = logoPath ? `${siteUrl}${logoPath}` : `${siteUrl}/icon.svg`

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'OGS Softwares',
    legalName: siteSettings?.legalCompanyName || 'OGS Softwares PVT LTD',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: resolvedLogo,
    },
    ...(siteSettings?.businessEmail ? { email: siteSettings.businessEmail } : {}),
    ...(siteSettings?.phone ? { telephone: siteSettings.phone } : {}),
    ...(address ? { address } : {}),
    ...(siteSettings?.businessEmail || siteSettings?.phone
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            ...(siteSettings?.phone ? { telephone: siteSettings.phone } : {}),
            ...(siteSettings?.businessEmail ? { email: siteSettings.businessEmail } : {}),
            contactType: 'customer service',
            availableLanguage: 'English',
          },
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'OGS Softwares',
    url: siteUrl,
    inLanguage: 'en',
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  }
}

export function buildWebPageJsonLd({
  title,
  description,
  pathname,
  type = 'WebPage',
}: {
  title: string
  description: string
  pathname: string
  type?: 'WebPage' | 'AboutPage' | 'ContactPage'
}) {
  const siteUrl = getSiteUrl()
  const canonicalPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  const pageUrl = `${siteUrl}${canonicalPath === '/' ? '' : canonicalPath}`

  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${pageUrl}/#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: {
      '@id': `${siteUrl}/#website`,
    },
    about: {
      '@id': `${siteUrl}/#organization`,
    },
  }
}

export function buildFaqJsonLd(items: ReadonlyArray<{ title: string; description: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.description,
      },
    })),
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
  const json = JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
  return React.createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: json },
  })
}
