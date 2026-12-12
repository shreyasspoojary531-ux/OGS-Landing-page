'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import { isChunkLoadError, tryChunkReloadOnce } from '@/components/errors/ErrorStateView'

export function RuntimeErrorShield() {
  const [isOffline, setIsOffline] = useState(false)
  const [chunkPromptVisible, setChunkPromptVisible] = useState(false)
  const [dismissedOffline, setDismissedOffline] = useState(false)

  useEffect(() => {
    const syncOnlineState = () => {
      const offline = typeof navigator !== 'undefined' && navigator.onLine === false
      setIsOffline(offline)
      if (!offline) setDismissedOffline(false)
    }

    syncOnlineState()

    const handleOffline = () => {
      setIsOffline(true)
      setDismissedOffline(false)
    }

    const handleOnline = () => {
      setIsOffline(false)
      setDismissedOffline(false)
    }

    const handleChunkFailure = (reason: unknown) => {
      if (!isChunkLoadError(reason)) return
      if (process.env.NODE_ENV !== 'production') {
        console.error('Chunk load failure detected:', reason)
      }
      const reloaded = tryChunkReloadOnce()
      if (!reloaded) {
        setChunkPromptVisible(true)
      }
    }

    const onWindowError = (event: ErrorEvent) => {
      if (event.error && isChunkLoadError(event.error)) {
        handleChunkFailure(event.error)
        return
      }
      const target = event.target
      if (
        target instanceof HTMLScriptElement &&
        target.src &&
        target.src.includes('/_next/static/')
      ) {
        handleChunkFailure(new Error(`Failed to load chunk ${target.src}`))
      }
    }

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (isChunkLoadError(event.reason)) {
        handleChunkFailure(event.reason)
      }
    }

    const onNetworkFailure = () => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setIsOffline(true)
        setDismissedOffline(false)
      }
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    window.addEventListener('error', onWindowError, true)
    window.addEventListener('unhandledrejection', onUnhandledRejection)
    window.addEventListener('ogs:network-error', onNetworkFailure)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('error', onWindowError, true)
      window.removeEventListener('unhandledrejection', onUnhandledRejection)
      window.removeEventListener('ogs:network-error', onNetworkFailure)
    }
  }, [])

  if (chunkPromptVisible) {
    return (
      <div
        role="alertdialog"
        aria-live="assertive"
        aria-labelledby="ogs-chunk-title"
        className="fixed right-4 bottom-4 left-4 z-[70] mx-auto max-w-md md:left-auto"
      >
        <div className="ogs-surface-card p-5">
          <div className="ogs-badge">
            <span className="ogs-badge-pill">
              <span className="ogs-badge-dot" aria-hidden="true" />
              <span>Update ready</span>
            </span>
            <span className="ogs-badge-text">New deployment</span>
          </div>
          <h2 id="ogs-chunk-title" className="mt-3 text-base font-semibold text-[#18181b]">
            Reload to load the latest version
          </h2>
          <p className="mt-1 text-sm text-[#52525b]">
            A page asset is out of date after a recent update. Reload the page to continue smoothly.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="ogs-btn-dark ogs-btn-dark--nav"
            >
              <span>Reload page</span>
            </button>
            <Link href="/" className="ogs-nav-link">
              Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!isOffline || dismissedOffline) {
    return null
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-labelledby="ogs-offline-title"
      className="fixed right-4 bottom-4 left-4 z-[70] mx-auto max-w-md md:left-auto"
    >
      <div className="ogs-surface-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="ogs-badge">
            <span className="ogs-badge-pill">
              <span className="ogs-badge-dot" aria-hidden="true" />
              <span>Offline</span>
            </span>
            <span className="ogs-badge-text">No connection</span>
          </div>
          <button
            type="button"
            onClick={() => setDismissedOffline(true)}
            aria-label="Dismiss offline notice"
            className="rounded-md px-2 py-1 text-xs font-medium text-[#52525b] hover:bg-black/5 hover:text-[#18181b]"
          >
            Dismiss
          </button>
        </div>
        <h2 id="ogs-offline-title" className="mt-3 text-base font-semibold text-[#18181b]">
          You appear to be offline
        </h2>
        <p className="mt-1 text-sm text-[#52525b]">
          Already loaded content stays visible, while navigation to new routes and enquiry
          submissions need an internet connection.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="ogs-btn-dark ogs-btn-dark--nav"
          >
            <span>Retry connection</span>
          </button>
        </div>
      </div>
    </div>
  )
}
