import type { Metadata } from 'next'
import React from 'react'

import { ErrorStateView } from '@/components/errors/ErrorStateView'
import { PageShell } from '@/components/layout/PageShell'

export const metadata: Metadata = {
  title: '403 — Access Restricted',
  description: 'You do not have permission to access this resource.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ForbiddenPage() {
  return (
    <PageShell>
      <ErrorStateView kind="forbidden" />
    </PageShell>
  )
}
