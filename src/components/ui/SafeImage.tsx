'use client'

import Image, { type ImageProps } from 'next/image'
import React, { useState } from 'react'

type SafeImageProps = Omit<ImageProps, 'onError'> & {
  fallback?: React.ReactNode
}

/**
 * Image wrapper that switches to a deterministic fallback if loading fails,
 * preventing broken image icons or collapsed layouts.
 */
export function SafeImage({ fallback = null, alt, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <>{fallback}</>
  }

  return <Image {...props} alt={alt} onError={() => setFailed(true)} />
}
