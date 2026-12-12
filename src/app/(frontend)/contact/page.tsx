import React from 'react'

import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { PageShell } from '@/components/layout/PageShell'
import { ObfuscatedEmail } from '@/components/ui/ObfuscatedEmail'
import { Reveal } from '@/components/ui/Reveal'
import { readCopyDeck } from '@/lib/copy'
import { encodeEmail } from '@/lib/email-obfuscation'
import { buildBreadcrumbJsonLd, buildMetadata, buildWebPageJsonLd, JsonLd } from '@/lib/seo'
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
      <JsonLd
        data={buildWebPageJsonLd({
          type: 'ContactPage',
          title: 'Contact OGS Softwares',
          description:
            'Contact OGS Softwares for general enquiries, gaming, software, and collaborations.',
          pathname: '/contact',
        })}
      />

      <section className="mx-auto w-full max-w-[72rem] px-4 pt-14 pb-20 md:px-6 md:pt-20">
        <div className="flex flex-col items-center text-center">
          <div className="ogs-badge">
            <span className="ogs-badge-pill">
              <span className="ogs-badge-dot" aria-hidden="true" />
              <span>Contact</span>
            </span>
            <span className="ogs-badge-text">Direct enquiry</span>
          </div>

          <h1 className="ogs-section-title mt-6 max-w-[48.75rem]">{contactHeading}</h1>
          {contactCopy && (
            <p className="mt-5 max-w-[38.75rem] whitespace-pre-line text-[0.96875rem] leading-relaxed text-[#52525b]">
              {contactCopy}
            </p>
          )}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal delayMs={0} className="lg:col-span-5">
            <div className="ogs-surface-card h-full p-7 md:p-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#18181b]">
                Contact details
              </h2>
              <dl className="mt-6 space-y-5 text-sm">
                {settings?.legalCompanyName && (
                  <div>
                    <dt className="text-xs font-medium text-[#71717a]">Company</dt>
                    <dd className="mt-1 font-medium text-[#18181b]">{settings.legalCompanyName}</dd>
                  </div>
                )}
                {settings?.businessEmail && (
                  <div>
                    <dt className="text-xs font-medium text-[#71717a]">Business email</dt>
                    <dd className="mt-1">
                      <ObfuscatedEmail
                        codes={encodeEmail(settings.businessEmail)}
                        fallbackLabel="Use the enquiry form"
                        className="font-medium text-[#18181b] underline decoration-black/15 underline-offset-4 transition-colors hover:text-[#4663ff]"
                      />
                    </dd>
                  </div>
                )}
                {settings?.phone && (
                  <div>
                    <dt className="text-xs font-medium text-[#71717a]">Primary 24/7 contact</dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                        className="font-medium text-[#18181b] transition-colors hover:text-[#4663ff]"
                      >
                        {settings.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {additionalPhones.length > 0 && (
                  <div>
                    <dt className="text-xs font-medium text-[#71717a]">
                      Additional contact numbers
                    </dt>
                    <dd className="mt-1.5 flex flex-col gap-1.5">
                      {additionalPhones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="text-[#3f3f46] transition-colors hover:text-[#18181b]"
                        >
                          {num}
                        </a>
                      ))}
                    </dd>
                  </div>
                )}
                {settings?.publicLocation && (
                  <div>
                    <dt className="text-xs font-medium text-[#71717a]">Location</dt>
                    <dd className="mt-1 text-[#3f3f46]">{settings.publicLocation}</dd>
                  </div>
                )}
                {settings?.registeredAddress && (
                  <div>
                    <dt className="text-xs font-medium text-[#71717a]">Registered address</dt>
                    <dd className="mt-1 whitespace-pre-line text-[#3f3f46]">
                      {settings.registeredAddress}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="ogs-surface-card p-7 md:p-8">
              <h2 className="mb-6 text-lg font-semibold tracking-[-0.02em] text-[#18181b]">
                Send an enquiry
              </h2>
              <EnquiryForm
                defaultType="general"
                turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}
