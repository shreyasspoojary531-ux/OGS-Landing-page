import React from 'react'

type MissingMarkerProps = {
  item: string
  target: string
}

export function MissingMarker({ item, target }: MissingMarkerProps) {
  if (process.env.NODE_ENV === 'production') {
    return null
  }

  return (
    <div
      role="status"
      className="rounded-[4px] border px-3 py-2 text-sm"
      style={{
        backgroundColor: 'var(--color-missing-bg)',
        borderColor: 'var(--color-missing-border)',
        color: 'var(--color-missing-ink)',
      }}
    >
      MISSING: {item} ({target})
    </div>
  )
}
