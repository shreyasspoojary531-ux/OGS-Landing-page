'use client'

import React, { useEffect } from 'react'

import {
  ErrorStateView,
  isChunkLoadError,
  tryChunkReloadOnce,
} from '@/components/errors/ErrorStateView'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const isChunk = isChunkLoadError(error)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      console.error('Route error boundary caught:', error)
    }
    if (isChunk) {
      tryChunkReloadOnce()
    }
  }, [error, isChunk])

  return (
    <ErrorStateView
      kind={isChunk ? 'chunk' : 'error'}
      onRetry={() => reset()}
    />
  )
}
