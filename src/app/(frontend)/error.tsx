'use client'

import React from 'react'

import { Button } from '@/components/ui/Button'

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-[var(--container-max)] flex-col justify-center px-5 py-20 md:px-10">
      <div className="space-y-4">
        <p className="font-code text-sm text-[var(--color-accent)]">Error</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
          Something went wrong
        </h1>
        <p className="max-w-[68ch] text-base text-[var(--color-ink-muted)]">
          An unexpected error prevented this page from rendering. Try reloading the view.
        </p>
        <div className="flex gap-3 pt-2">
          <Button type="button" variant="primary" onClick={() => reset()}>
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Return to homepage
          </Button>
        </div>
      </div>
    </main>
  )
}
