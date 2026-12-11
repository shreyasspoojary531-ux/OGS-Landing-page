import Link from 'next/link'
import React from 'react'

import { StatusLabel } from './StatusLabel'

type RecordRowProps = {
  href?: string
  code?: string
  title: string
  summary?: string | null
  status?: string | null
  meta?: string | null
}

export function RecordRow({
  href,
  code,
  title,
  summary,
  status,
  meta,
}: RecordRowProps) {
  const content = (
    <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between">
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-3">
          {code && (
            <span className="font-code text-xs font-medium text-[var(--color-accent)]">
              {code}
            </span>
          )}
          <span className="text-base font-medium text-[var(--color-ink)]">{title}</span>
          {status && <StatusLabel status={status} />}
        </div>
        {summary && (
          <p className="max-w-[68ch] text-sm text-[var(--color-ink-muted)]">{summary}</p>
        )}
      </div>
      {meta && (
        <span className="shrink-0 text-xs text-[var(--color-ink-muted)]">{meta}</span>
      )}
    </div>
  )

  if (href) {
    return (
      <Link
        href={href}
        className="block border-b border-[var(--color-border)] transition-colors duration-150 hover:bg-[var(--color-surface)] sm:px-3 sm:-mx-3 rounded-[4px]"
      >
        {content}
      </Link>
    )
  }

  return <div className="border-b border-[var(--color-border)]">{content}</div>
}
