import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Instrument_Sans, Inter } from 'next/font/google'
import React from 'react'

import { RuntimeErrorShield } from '@/components/errors/RuntimeErrorShield'
import { SmoothScroll } from '@/components/ui/SmoothScroll'
import { DEFAULT_KEYWORDS, getSiteUrl } from '@/lib/seo'
import './globals.css'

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

const DEFAULT_TITLE = 'OGS Softwares | Building Technology for the Future'
const DEFAULT_DESCRIPTION =
  'OGS Softwares is a diversified technology company building games, applications, business software and emerging technology solutions, with a global vision and a people-first approach.'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fafafa',
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: 'OGS Softwares',
  title: {
    default: DEFAULT_TITLE,
    template: '%s | OGS Softwares',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: 'OGS Softwares' }],
  creator: 'OGS Softwares',
  publisher: 'OGS Softwares PVT LTD',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'OGS Softwares',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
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
}

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <noscript>
          <div
            role="note"
            className="border-b border-[#e4e4e7] bg-[#ffffff] px-4 py-3 text-center text-sm text-[#18181b]"
          >
            JavaScript is disabled in your browser. Core pages remain readable, while interactive
            animations and the enquiry form require JavaScript.
          </div>
        </noscript>
        <SmoothScroll />
        <RuntimeErrorShield />
        {children}
      </body>
    </html>
  )
}
