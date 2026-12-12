import React from 'react'

import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { PageShell } from '@/components/layout/PageShell'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SiteLink } from '@/components/ui/SiteLink'
import { readCopyDeck } from '@/lib/copy'
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from '@/lib/seo'
import { getSiteData } from '@/lib/site-data'

export const metadata = buildMetadata({
  title: 'Contact',
  description: 'Contact OGS Softwares for general enquiries, gaming, software, and collaborations.',
  pathname: '/contact',
})

export default async function ContactPage() {
  const [siteData, copy] = await Promise.all([getSiteData(), readCopyDeck()])
  const contactHeading = copy['Contact Heading'] || "Let's Start a Conversation."
  const contactCopy = copy['Contact'] || ''
  const settings = siteData.siteSettings
  const additionalPhones = settings?.additionalPhones ?? []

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
          {contactHeading}
        </h1>
        {contactCopy && (
          <p className="mt-4 max-w-[68ch] whitespace-pre-line text-base leading-relaxed text-[var(--color-ink-muted)]">
            {contactCopy}
          </p>
        )}
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="text-xl font-semibold text-[var(--color-ink)]">Contact details</h2>
            <dl className="space-y-4 text-sm">
              {settings?.legalCompanyName && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Company</dt>
                  <dd className="mt-1 font-medium text-[var(--color-ink)]">
                    {settings.legalCompanyName}
                  </dd>
                </div>
              )}
              {settings?.businessEmail && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Business email</dt>
                  <dd className="mt-1">
                    <SiteLink href={`mailto:${settings.businessEmail}`}>
                      {settings.businessEmail}
                    </SiteLink>
                  </dd>
                </div>
              )}
              {settings?.phone && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Primary 24/7 contact</dt>
                  <dd className="mt-1">
                    <SiteLink href={`tel:${settings.phone.replace(/\s+/g, '')}`}>
                      {settings.phone}
                    </SiteLink>
                  </dd>
                </div>
              )}
              {additionalPhones.length > 0 && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">
                    Additional contact numbers
                  </dt>
                  <dd className="mt-1 flex flex-col gap-1">
                    {additionalPhones.map((num) => (
                      <SiteLink key={num} href={`tel:${num.replace(/\s+/g, '')}`}>
                        {num}
                      </SiteLink>
                    ))}
                  </dd>
                </div>
              )}
              {settings?.publicLocation && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Location</dt>
                  <dd className="mt-1 text-[var(--color-ink)]">{settings.publicLocation}</dd>
                </div>
              )}
              {settings?.registeredAddress && (
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Registered address</dt>
                  <dd className="mt-1 whitespace-pre-line text-[var(--color-ink)]">
                    {settings.registeredAddress}
                  </dd>
                </div>
              )}
            </dl>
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
