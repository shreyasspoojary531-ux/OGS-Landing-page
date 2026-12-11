import React from 'react'

import { PageShell } from '@/components/layout/PageShell'
import { Button } from '@/components/ui/Button'
import { SectionWrapper } from '@/components/ui/SectionWrapper'

export default function NotFoundPage() {
  return (
    <PageShell>
      <SectionWrapper bordered={false}>
        <div className="space-y-4">
          <p className="font-code text-sm text-[var(--color-accent)]">404</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            Page not found
          </h1>
          <p className="max-w-[68ch] text-base text-[var(--color-ink-muted)]">
            The requested page does not exist or has moved.
          </p>
          <div className="pt-2">
            <Button href="/" variant="primary">
              Return to homepage
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </PageShell>
  )
}
