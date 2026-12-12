'use client'

import React, { useSyncExternalStore } from 'react'

import { decodeEmail } from '@/lib/email-obfuscation'

type ObfuscatedEmailProps = {
  codes: ReadonlyArray<number>
  prefix?: string
  className?: string
  fallbackLabel?: string
}

const subscribe = () => () => {}

/**
 * Reconstructs a clickable mailto link on the client so scrapers reading static
 * HTML cannot harvest plain email addresses.
 */
export function ObfuscatedEmail({
  codes,
  prefix = '',
  className = '',
  fallbackLabel = 'Email available on request',
}: ObfuscatedEmailProps) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

  if (!mounted) {
    return <span className={className}>{fallbackLabel}</span>
  }

  const email = decodeEmail(codes)
  return (
    <a href={`mailto:${email}`} className={className}>
      {prefix}
      {email}
    </a>
  )
}
