import React from 'react'

const STATUS_LABELS: Record<string, string> = {
  priority: 'Current priority',
  active: 'Active',
  planned: 'Planned',
  'in-development': 'In development',
  'in-testing': 'In testing',
  live: 'Live',
  'on-hold': 'On hold',
  'in-preparation': 'In preparation',
  unconfirmed: 'Status unconfirmed',
}

type StatusLabelProps = {
  status: string
}

export function StatusLabel({ status }: StatusLabelProps) {
  const label = STATUS_LABELS[status] ?? status
  const isPriority = status === 'priority' || status === 'live'

  return (
    <span
      className="inline-flex items-center rounded-[4px] border px-2.5 py-0.5 text-xs font-medium"
      style={{
        borderColor: isPriority ? 'var(--color-accent)' : 'var(--color-border)',
        backgroundColor: isPriority ? 'rgba(186, 208, 255, 0.1)' : 'var(--color-surface)',
        color: isPriority ? 'var(--color-accent)' : 'var(--color-ink-muted)',
      }}
    >
      {label}
    </span>
  )
}
