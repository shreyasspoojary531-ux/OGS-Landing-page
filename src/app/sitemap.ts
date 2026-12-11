import type { MetadataRoute } from 'next'

import { getSiteUrl } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl()
  const siteData = await getSiteData()
  const now = new Date()

  const staticRoutes = [
    '',
    '/about',
    '/leadership',
    '/verticals',
    '/projects',
    '/partnerships',
    '/careers',
    '/news',
    '/contact',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
  }))

  const verticalRoutes = siteData.verticals.flatMap((v) => {
    const base = {
      url: `${siteUrl}/verticals/${v.slug}`,
      lastModified: now,
    }
    if (v.entry.hasRoadmap) {
      return [
        base,
        {
          url: `${siteUrl}/verticals/${v.slug}/roadmap`,
          lastModified: now,
        },
      ]
    }
    return [base]
  })

  const projectRoutes = siteData.projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: p.releaseDate ? new Date(p.releaseDate) : now,
  }))

  const newsRoutes = siteData.news.map((n) => ({
    url: `${siteUrl}/news/${n.slug}`,
    lastModified: n.entry.date ? new Date(n.entry.date) : now,
  }))

  const jobRoutes = siteData.jobs.map((j) => ({
    url: `${siteUrl}/careers/${j.slug}`,
    lastModified: j.entry.publishDate ? new Date(j.entry.publishDate) : now,
  }))

  const pageRoutes = siteData.pages
    .filter((p) => p.slug !== 'home' && p.slug !== 'about' && p.slug !== 'partnerships')
    .map((p) => ({
      url: `${siteUrl}${p.entry.type === 'legal' ? `/legal/${p.slug}` : `/${p.slug}`}`,
      lastModified: p.entry.publishDate ? new Date(p.entry.publishDate) : now,
    }))

  return [
    ...staticRoutes,
    ...verticalRoutes,
    ...projectRoutes,
    ...newsRoutes,
    ...jobRoutes,
    ...pageRoutes,
  ]
}
