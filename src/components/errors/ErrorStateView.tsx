'use client'

import Link from 'next/link'
import React from 'react'

import './not-found.css'

export type ErrorStateKind = 'error' | 'chunk' | 'forbidden' | 'offline'

type ErrorStateViewProps = {
  kind?: ErrorStateKind
  code?: string
  badge?: string
  title?: string
  description?: string
  onRetry?: () => void
  onReload?: () => void
  showHomeLink?: boolean
}

const DEFAULTS: Record<
  ErrorStateKind,
  { code: string; badge: string; title: string; description: string }
> = {
  error: {
    code: '500',
    badge: 'Unexpected error',
    title: 'Something went wrong',
    description:
      'An unexpected issue prevented this view from rendering. Try reloading the page or return to the homepage.',
  },
  chunk: {
    code: '503',
    badge: 'Update detected',
    title: 'A newer version is available',
    description:
      'A page module could not be loaded, usually because the site was recently updated. Reload to fetch the latest files.',
  },
  forbidden: {
    code: '403',
    badge: 'Access restricted',
    title: 'Access to this resource is restricted',
    description:
      'You do not have permission to view this page or action. Return to the homepage or contact OGS Softwares if you believe this is an error.',
  },
  offline: {
    code: 'OFFLINE',
    badge: 'Connection lost',
    title: 'You appear to be offline',
    description:
      'We could not reach the network. Check your internet connection and try loading the page again.',
  },
}

export function ErrorStateView({
  kind = 'error',
  code,
  badge,
  title,
  description,
  onRetry,
  onReload,
  showHomeLink = true,
}: ErrorStateViewProps) {
  const preset = DEFAULTS[kind]
  const resolvedCode = code ?? preset.code
  const resolvedBadge = badge ?? preset.badge
  const resolvedTitle = title ?? preset.title
  const resolvedDescription = description ?? preset.description

  const handleReload = () => {
    if (onReload) {
      onReload()
      return
    }
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  return (
    <section
      className="ogs-404-root"
      aria-labelledby="ogs-error-heading"
      role="main"
    >
      <div className="ogs-404-grid" aria-hidden="true" />

      <div className="ogs-404-stage ogs-404-enter">
        <div className="ogs-badge">
          <span className="ogs-badge-pill">
            <span className="ogs-badge-dot" aria-hidden="true" />
            <span>Status {resolvedCode}</span>
          </span>
          <span className="ogs-badge-text">{resolvedBadge}</span>
        </div>

        <h1 id="ogs-error-heading" className="ogs-404-title">
          {resolvedTitle}
        </h1>

        <p className="ogs-404-copy">{resolvedDescription}</p>

        <div className="ogs-404-actions">
          {onRetry && (
            <button type="button" onClick={onRetry} className="ogs-btn-dark">
              <span>Try again</span>
              <svg className="ogs-btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {(kind === 'error' || kind === 'chunk' || kind === 'offline') && (
            <button
              type="button"
              onClick={handleReload}
              className={onRetry ? 'ogs-btn-light' : 'ogs-btn-dark'}
            >
              <span>Reload page</span>
            </button>
          )}

          {showHomeLink && (
            <Link href="/" className={kind === 'forbidden' ? 'ogs-btn-dark' : 'ogs-btn-light'}>
              Return to homepage
            </Link>
          )}
        </div>

        <nav className="ogs-404-links" aria-label="Main site sections">
          <Link href="/#what-we-build" className="ogs-nav-link">
            What We Build
          </Link>
          <Link href="/about" className="ogs-nav-link">
            About OGS
          </Link>
          <Link href="/contact" className="ogs-nav-link">
            Contact
          </Link>
        </nav>
      </div>
    </section>
  )
}

export function isChunkLoadError(err: unknown): boolean {
  if (!err) return false
  const message =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'string'
        ? err
        : typeof err === 'object' && 'message' in err
          ? String((err as { message?: unknown }).message ?? '')
          : ''

  return /ChunkLoadError|Loading chunk [\d]+ failed|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
    message,
  )
}

const CHUNK_RETRY_KEY = 'ogs_chunk_retry_at'
const CHUNK_RETRY_WINDOW_MS = 30_000

/**
 * Attempts a single guarded page reload for stale chunk failures after deployments.
 * Returns true if a reload was triggered, false if already retried recently.
 */
export function tryChunkReloadOnce(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const raw = window.sessionStorage.getItem(CHUNK_RETRY_KEY)
    const lastRetry = raw ? Number(raw) : 0
    const now = Date.now()
    if (lastRetry && now - lastRetry < CHUNK_RETRY_WINDOW_MS) {
      return false
    }
    window.sessionStorage.setItem(CHUNK_RETRY_KEY, String(now))
    window.location.reload()
    return true
  } catch {
    return false
  }
}
