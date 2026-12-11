import React from 'react'

import { Hero } from '@/components/Hero'
import { HomepageSections } from '@/components/home/HomepageSections'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { getBrandLogoPath } from '@/lib/brand'
import { readCopyDeck } from '@/lib/copy'
import {
  buildMetadata,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  JsonLd,
} from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export async function generateMetadata() {
  const siteData = await getSiteData()
  return buildMetadata({
    title: siteData.siteSettings?.defaultSeo?.title || 'OGS Softwares',
    description: siteData.siteSettings?.defaultSeo?.description || undefined,
    pathname: '/',
    ogImage: siteData.siteSettings?.defaultSeo?.ogImage?.image,
  })
}

export default async function HomePage() {
  const [siteData, brandLogoPath, copy] = await Promise.all([
    getSiteData(),
    getBrandLogoPath(),
    readCopyDeck(),
  ])

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <JsonLd data={buildOrganizationJsonLd(siteData.siteSettings)} />
      <JsonLd data={buildWebSiteJsonLd()} />
      <main>
        <Hero brandLogoPath={brandLogoPath} navItems={siteData.navItems} />
        <HomepageSections
          copy={copy}
          verticals={siteData.verticals}
          featuredProjects={siteData.featuredProjects}
          news={siteData.news}
          annualProjectTarget={siteData.siteSettings?.annualProjectTarget}
          businessEmail={siteData.siteSettings?.businessEmail}
        />
      </main>
      <SiteFooter
        siteSettings={siteData.siteSettings}
        footer={siteData.footer}
        verticals={siteData.verticals}
      />
    </div>
  )
}
