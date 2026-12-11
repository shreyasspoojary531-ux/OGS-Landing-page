import React from 'react'

type ProjectCodeTileProps = {
  code: string
  verticalName?: string
  aspect?: 'video' | 'square'
}

export function ProjectCodeTile({
  code,
  verticalName,
  aspect = 'video',
}: ProjectCodeTileProps) {
  const ratio = aspect === 'square' ? 'aspect-square' : 'aspect-video'

  return (
    <div
      className={`${ratio} flex w-full flex-col justify-between rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5`}
    >
      <span className="text-xs text-[var(--color-ink-muted)]">
        {verticalName || 'OGS Softwares'}
      </span>
      <span className="font-code text-2xl font-medium tracking-tight text-[var(--color-ink)]">
        {code}
      </span>
    </div>
  )
}
