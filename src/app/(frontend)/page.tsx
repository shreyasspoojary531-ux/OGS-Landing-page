import React from 'react'

import { Hero } from '@/components/Hero'
import { HomepageSections } from '@/components/home/HomepageSections'
import { FloatingNavbar } from '@/components/layout/FloatingNavbar'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { getBrandLogoPath } from '@/lib/brand'
import { readCopyDeck } from '@/lib/copy'
import { HOMEPAGE_FAQ_ITEMS } from '@/lib/faq'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
  buildOrganizationJsonLd,
  buildWebPageJsonLd,
  buildWebSiteJsonLd,
  JsonLd,
} from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export async function generateMetadata() {
  const siteData = await getSiteData()
  return buildMetadata({
    title:
      siteData.siteSettings?.defaultSeo?.title ||
      'OGS Softwares | Building Technology for the Future',
    description:
      siteData.siteSettings?.defaultSeo?.description || undefined,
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

  const pageTitle =
    siteData.siteSettings?.defaultSeo?.title ||
    'OGS Softwares | Building Technology for the Future'
  const pageDescription =
    siteData.siteSettings?.defaultSeo?.description ||
    'OGS Softwares builds games, business software, AI systems, and enterprise projects.'

  return (
    <div id="top" className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <JsonLd data={buildOrganizationJsonLd(siteData.siteSettings, brandLogoPath)} />
      <JsonLd data={buildWebSiteJsonLd()} />
      <JsonLd
        data={buildWebPageJsonLd({
          title: pageTitle,
          description: pageDescription,
          pathname: '/',
        })}
      />
      <JsonLd data={buildBreadcrumbJsonLd([{ name: 'Home', pathname: '/' }])} />
      <JsonLd data={buildFaqJsonLd(HOMEPAGE_FAQ_ITEMS)} />
      <FloatingNavbar brandLogoPath={brandLogoPath} navItems={siteData.navItems} />
      <main>
        <Hero supportingCopy={copy['Hero Supporting Copy']} />
        <HomepageSections copy={copy} />
      </main>
      <SiteFooter
        siteSettings={siteData.siteSettings}
        footer={siteData.footer}
      />
    </div>
  )
}
