import React from 'react'

import { FloatingNavbar } from '@/components/layout/FloatingNavbar'
import { SiteFooter } from '@/components/layout/SiteFooter'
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
    <div id="top" className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <FloatingNavbar brandLogoPath={brandLogoPath} navItems={siteData.navItems} />
      <main className="flex-1 pt-[76px] md:pt-[90px]">{children}</main>
      <SiteFooter
        siteSettings={siteData.siteSettings}
        footer={siteData.footer}
      />
    </div>
  )
}
