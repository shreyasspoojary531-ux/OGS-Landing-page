import React from 'react'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { getBrandLogoPath } from '@/lib/brand'
import { getSiteData } from '@/lib/site-data'

type PageShellProps = {
  children: React.ReactNode
}

export async function PageShell({ children }: PageShellProps) {
  const [siteData, brandLogoPath] = await Promise.all([
    getSiteData(),
    getBrandLogoPath(),
  ])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <SiteHeader brandLogoPath={brandLogoPath} navItems={siteData.navItems} />
      <main className="flex-1">{children}</main>
      <SiteFooter
        siteSettings={siteData.siteSettings}
        footer={siteData.footer}
        verticals={siteData.verticals}
      />
    </div>
  )
}
