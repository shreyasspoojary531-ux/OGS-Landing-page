import React from 'react'

import { ProjectCodeTile } from './ProjectCodeTile'
import { SafeImage } from './SafeImage'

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
  const fallbackNode = fallbackCode ? (
    <ProjectCodeTile code={fallbackCode} verticalName={fallbackLabel} />
  ) : (
    <div
      className="flex aspect-video w-full flex-col justify-between rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
      role="img"
      aria-label={alt || fallbackLabel || 'Media preview unavailable'}
    >
      <span className="text-xs text-[var(--color-ink-muted)]">
        {fallbackLabel || 'OGS Softwares'}
      </span>
      <span className="text-sm font-medium text-[var(--color-ink)]">
        {alt || 'Preview unavailable'}
      </span>
    </div>
  )

  if (!src) {
    return fallbackCode ? fallbackNode : null
  }

  return (
    <figure className="space-y-2">
      <div className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]">
        <SafeImage
          src={src}
          alt={alt || ''}
          width={width}
          height={height}
          className="h-auto w-full object-cover"
          fallback={fallbackNode}
        />
      </div>
      {caption && (
        <figcaption className="text-xs text-[var(--color-ink-muted)]">{caption}</figcaption>
      )}
    </figure>
  )
}
