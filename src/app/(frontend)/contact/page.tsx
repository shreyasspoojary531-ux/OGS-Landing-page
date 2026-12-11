import React from 'react'

import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { PageShell } from '@/components/layout/PageShell'
import { MissingMarker } from '@/components/ui/MissingMarker'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Contact',
  description: 'Contact OGS Softwares.',
  pathname: '/contact',
})

export default async function ContactPage() {
  const [siteData, copy] = await Promise.all([getSiteData(), readCopyDeck()])
  const isDev = process.env.NODE_ENV !== 'production'
  const contactCopy = copy['Contact'] || null
  const settings = siteData.siteSettings

  return (
    <PageShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', pathname: '/' },
          { name: 'Contact', pathname: '/contact' },
        ])}
      />
      <SectionWrapper bordered={false}>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-4xl">
          Contact
        </h1>
        {contactCopy ? (
          <p className="mt-4 max-w-[68ch] whitespace-pre-line text-base text-[var(--color-ink-muted)]">
            {contactCopy}
          </p>
        ) : (
          isDev && (
            <div className="mt-4">
              <MissingMarker item="Contact copy" target="content/copy.md -> ## Contact" />
            </div>
          )
        )}
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="text-xl font-semibold text-[var(--color-ink)]">Direct details</h2>
            <dl className="space-y-4 text-sm">
              {settings?.legalCompanyName && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Company</dt>
                  <dd className="mt-1 text-[var(--color-ink)]">{settings.legalCompanyName}</dd>
                </div>
              )}
              {settings?.businessEmail && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Email</dt>
                  <dd className="mt-1">
                    <SiteLink href={`mailto:${settings.businessEmail}`}>
                      {settings.businessEmail}
                    </SiteLink>
                  </dd>
                </div>
              )}
              {settings?.phone && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Phone</dt>
                  <dd className="mt-1 text-[var(--color-ink)]">{settings.phone}</dd>
                </div>
              )}
              {settings?.registeredAddress && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Address</dt>
                  <dd className="mt-1 whitespace-pre-line text-[var(--color-ink)]">
                    {settings.registeredAddress}
                  </dd>
                </div>
              )}
            </dl>
            {isDev &&
              (!settings?.businessEmail || !settings?.registeredAddress) && (
                <MissingMarker
                  item="Company contact fields"
                  target="content/settings/site-settings.yaml"
                />
              )}
          </div>

          <div className="lg:col-span-7">
            <h2 className="mb-6 text-xl font-semibold text-[var(--color-ink)]">
              Send an enquiry
            </h2>
            <EnquiryForm
              defaultType="general"
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
            />
          </div>
        </div>
      </SectionWrapper>
    </PageShell>
  )
}
