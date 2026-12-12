import type { MetadataRoute } from 'next'

import { getSiteUrl } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl()
  const siteData = await getSiteData()
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const legalRoutes: MetadataRoute.Sitemap = siteData.pages
    .filter((p) => p.entry.type === 'legal')
    .map((p) => ({
      url: `${siteUrl}/legal/${p.slug}`,
      lastModified: p.entry.publishDate ? new Date(p.entry.publishDate) : now,
      changeFrequency: 'yearly',
      priority: 0.5,
    }))

  return [...staticRoutes, ...legalRoutes]
}
