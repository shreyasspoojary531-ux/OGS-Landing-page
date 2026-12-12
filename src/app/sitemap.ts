import type { MetadataRoute } from 'next'

import { getSiteUrl } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl()
  const siteData = await getSiteData()
  const now = new Date()

  const staticRoutes = ['', '/about', '/contact'].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
  }))

  const legalRoutes = siteData.pages
    .filter((p) => p.entry.type === 'legal')
    .map((p) => ({
      url: `${siteUrl}/legal/${p.slug}`,
      lastModified: p.entry.publishDate ? new Date(p.entry.publishDate) : now,
    }))

  return [...staticRoutes, ...legalRoutes]
}
