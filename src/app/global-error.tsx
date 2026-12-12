'use client'

import { IBM_Plex_Mono, Instrument_Sans, Inter } from 'next/font/google'
import React, { useEffect } from 'react'

import {
  ErrorStateView,
  isChunkLoadError,
  tryChunkReloadOnce,
} from '@/components/errors/ErrorStateView'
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

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const isChunk = isChunkLoadError(error)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Global error boundary caught:', error)
    }
    if (isChunk) {
      tryChunkReloadOnce()
    }
  }, [error, isChunk])

  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <ErrorStateView
          kind={isChunk ? 'chunk' : 'error'}
          onRetry={() => reset()}
        />
      </body>
    </html>
  )
}
