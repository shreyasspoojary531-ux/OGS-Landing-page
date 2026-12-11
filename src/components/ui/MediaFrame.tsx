import Image from 'next/image'
import React from 'react'

import { ProjectCodeTile } from './ProjectCodeTile'

type MediaFrameProps = {
  src?: string | null
  alt?: string | null
  fallbackCode?: string
  fallbackLabel?: string
  width?: number
  height?: number
  caption?: string | null
}

export function MediaFrame({
  src,
  alt,
  fallbackCode,
  fallbackLabel,
  width = 1200,
  height = 675,
  caption,
}: MediaFrameProps) {
  if (!src) {
    if (fallbackCode) {
      return <ProjectCodeTile code={fallbackCode} verticalName={fallbackLabel} />
    }
    return null
  }

  return (
    <figure className="space-y-2">
      <div className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]">
        <Image
          src={src}
          alt={alt || ''}
          width={width}
          height={height}
          className="h-auto w-full object-cover"
        />
      </div>
      {caption && (
        <figcaption className="text-xs text-[var(--color-ink-muted)]">{caption}</figcaption>
      )}
    </figure>
  )
}
