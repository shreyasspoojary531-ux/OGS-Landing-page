import type { Metadata } from 'next'
import React from 'react'

import { NotFoundExperience } from '@/components/errors/NotFoundExperience'
import { PageShell } from '@/components/layout/PageShell'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page does not exist or has moved.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFoundPage() {
  return (
    <PageShell>
      <NotFoundExperience />
    </PageShell>
  )
}
