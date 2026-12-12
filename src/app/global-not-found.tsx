import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Instrument_Sans, Inter } from 'next/font/google'
import React from 'react'

import { NotFoundExperience } from '@/components/errors/NotFoundExperience'
import { FloatingNavbar } from '@/components/layout/FloatingNavbar'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { getBrandLogoPath } from '@/lib/brand'
import { getSiteData } from '@/lib/site-data'
import './(frontend)/globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fafafa',
}

export const metadata: Metadata = {
  title: '404 — Page Not Found | OGS Softwares',
  description: 'The requested page does not exist or has moved.',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function GlobalNotFound() {
  let siteData: Awaited<ReturnType<typeof getSiteData>> | null = null
  let brandLogoPath: string | null = null

  try {
    ;[siteData, brandLogoPath] = await Promise.all([
      getSiteData(),
      getBrandLogoPath(),
    ])
  } catch {
    siteData = null
    brandLogoPath = null
  }

  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <div
          id="top"
          className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]"
        >
          <FloatingNavbar
            brandLogoPath={brandLogoPath}
            navItems={siteData?.navItems ?? []}
          />
          <main className="flex-1 pt-[76px] md:pt-[90px]">
            <NotFoundExperience />
          </main>
          <SiteFooter
            siteSettings={siteData?.siteSettings ?? null}
            footer={siteData?.footer ?? null}
          />
        </div>
      </body>
    </html>
  )
}
