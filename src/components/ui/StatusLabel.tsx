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
      className="inline-flex items-center rounded-[4px] border px-2 py-1 text-xs font-medium"
      style={{
        borderColor: isPriority ? '#c7d2fe' : 'var(--color-border)',
        backgroundColor: isPriority ? '#eef2ff' : 'var(--color-surface)',
        color: isPriority ? '#3b55e6' : 'var(--color-ink-muted)',
      }}
    >
      {label}
    </span>
  )
}
