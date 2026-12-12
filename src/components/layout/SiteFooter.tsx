import React from 'react'

import { SiteLink } from '@/components/ui/SiteLink'

type FooterColumn = {
  heading: string
  links: ReadonlyArray<{ label: string; href: string }>
}

type SiteFooterProps = {
  siteSettings: {
    legalCompanyName?: string | null
    publicLocation?: string | null
    registeredAddress?: string | null
    businessEmail?: string | null
    phone?: string | null
    registrationNumbers?: ReadonlyArray<{ label: string; value: string }> | null
  } | null
  footer: {
    columns?: ReadonlyArray<FooterColumn> | null
    legalNote?: string | null
  } | null
}

export function SiteFooter({ siteSettings, footer }: SiteFooterProps) {
  const defaultLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'What We Build', href: '/#what-we-build' },
    { label: 'Contact', href: '/contact' },
  ]

  const columns =
    footer?.columns && footer.columns.length > 0
      ? footer.columns
      : [{ heading: 'Navigation', links: defaultLinks }]

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-14 text-sm text-[var(--color-ink-muted)]">
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-10 px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <p className="font-semibold text-[var(--color-ink)]">OGS Softwares</p>
            <p className="max-w-[52ch]">
              Building products, platforms and technology solutions across gaming, applications,
              business software and emerging technologies.
            </p>
            {siteSettings?.legalCompanyName && (
              <p className="text-xs text-[var(--color-ink-muted)]">
                {siteSettings.legalCompanyName}
                {siteSettings.publicLocation ? ` · ${siteSettings.publicLocation}` : ''}
              </p>
            )}
            {siteSettings?.registeredAddress && (
              <p className="max-w-[44ch] whitespace-pre-line text-xs">
                {siteSettings.registeredAddress}
              </p>
            )}
            {siteSettings?.registrationNumbers && siteSettings.registrationNumbers.length > 0 && (
              <dl className="space-y-1 pt-2 text-xs">
                {siteSettings.registrationNumbers.map((reg) => (
                  <div key={`${reg.label}-${reg.value}`} className="flex gap-2">
                    <dt className="text-[var(--color-ink-muted)]">{reg.label}:</dt>
                    <dd className="text-[var(--color-ink)]">{reg.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="space-y-3">
            {columns.map((col) => (
              <div key={col.heading} className="space-y-2">
                <p className="font-medium text-[var(--color-ink)]">{col.heading}</p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <SiteLink href={link.href} variant="nav">
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <p className="font-medium text-[var(--color-ink)]">Contact</p>
            <ul className="space-y-2">
              {siteSettings?.businessEmail && (
                <li>
                  <SiteLink href={`mailto:${siteSettings.businessEmail}`} variant="nav">
                    {siteSettings.businessEmail}
                  </SiteLink>
                </li>
              )}
              {siteSettings?.phone && (
                <li>
                  <SiteLink
                    href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                    variant="nav"
                  >
                    {siteSettings.phone}
                  </SiteLink>
                </li>
              )}
            </ul>
          </div>
        </div>

        <p className="border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-ink-muted)]">
          {footer?.legalNote || 'Technology for Everyone. Solutions for Every Industry.'}
        </p>
      </div>
    </footer>
  )
}
