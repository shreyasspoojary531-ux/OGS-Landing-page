import { notFound } from 'next/navigation'
import React from 'react'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Button } from '@/components/ui/Button'
import {
  CheckboxField,
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/ui/FormFields'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { ProjectCodeTile } from '@/components/ui/ProjectCodeTile'
import { RecordRow } from '@/components/ui/RecordRow'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { StatusLabel } from '@/components/ui/StatusLabel'
import { getBrandLogoPath } from '@/lib/brand'
import { getSiteData } from '@/lib/site-data'

export const dynamic = 'force-dynamic'

export default async function ComponentKitPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  const [siteData, brandLogoPath] = await Promise.all([
    getSiteData(),
    getBrandLogoPath(),
  ])

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <SiteHeader brandLogoPath={brandLogoPath} navItems={siteData.navItems} />

      <main>
        <SectionWrapper bordered={false}>
          <h1 className="mb-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
            Component kit (dev only)
          </h1>
          <p className="max-w-[68ch] text-[var(--color-ink-muted)]">
            Core UI primitives implementing the design tokens in{' '}
            <code className="font-code text-xs text-[var(--color-ink)]">docs/design-plan.md</code>.
          </p>
        </SectionWrapper>

        <SectionWrapper heading="Links and buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/partnerships" variant="primary">
              Send enquiry
            </Button>
            <Button href="/verticals/gaming/roadmap" variant="secondary">
              View roadmap
            </Button>
            <SiteLink href="/projects">View all projects</SiteLink>
            <SiteLink href="/about" variant="nav">
              Navigation link
            </SiteLink>
          </div>
        </SectionWrapper>

        <SectionWrapper heading="Status labels">
          <div className="flex flex-wrap gap-3">
            <StatusLabel status="priority" />
            <StatusLabel status="active" />
            <StatusLabel status="planned" />
            <StatusLabel status="in-development" />
            <StatusLabel status="in-testing" />
            <StatusLabel status="live" />
            <StatusLabel status="on-hold" />
            <StatusLabel status="unconfirmed" />
          </div>
        </SectionWrapper>

        <SectionWrapper heading="Project code tile and media frame">
          <div className="grid gap-6 md:grid-cols-2">
            <ProjectCodeTile code="OG-001" verticalName="Gaming and game development" />
            <MediaFrame
              fallbackCode="SW-001"
              fallbackLabel="Software and application development"
              caption="Fallback typographic tile when project media is not supplied."
            />
          </div>
        </SectionWrapper>

        <SectionWrapper heading="Record rows">
          <div>
            <RecordRow
              href="/verticals/gaming"
              code="OG-001 – OG-050"
              title="Gaming and game development"
              summary="YouTube Playables games; Android games published on Google Play; later iOS, PC, Steam, and Microsoft."
              status="priority"
              meta="Roadmap active"
            />
            <RecordRow
              href="/verticals/software"
              title="Software and application development"
              summary="B2B SaaS, business management software, logistics and supply chain applications."
              status="active"
            />
          </div>
        </SectionWrapper>

        <SectionWrapper heading="Form fields and dev marker">
          <div className="max-w-xl space-y-5">
            <TextField
              id="kit-name"
              name="name"
              label="Full name"
              required
              placeholder="Enter full name"
            />
            <SelectField
              id="kit-type"
              name="type"
              label="Enquiry type"
              required
              options={[
                { label: 'Partnership', value: 'partnership' },
                { label: 'Enterprise or government', value: 'enterprise-government' },
              ]}
            />
            <TextAreaField
              id="kit-msg"
              name="message"
              label="Project brief"
              error="Provide a short summary of your requirements."
            />
            <CheckboxField
              id="kit-consent"
              name="consent"
              label="I consent to OGS Softwares reviewing this enquiry."
              required
            />
            <MissingMarker item="Example missing field" target="content/copy.md" />
          </div>
        </SectionWrapper>
      </main>

      <SiteFooter
        siteSettings={siteData.siteSettings}
        footer={siteData.footer}
        verticals={siteData.verticals}
      />
    </div>
  )
}
