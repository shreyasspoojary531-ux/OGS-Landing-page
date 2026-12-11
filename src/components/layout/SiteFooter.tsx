import React from 'react'

import { MissingMarker } from '@/components/ui/MissingMarker'
import { SiteLink } from '@/components/ui/SiteLink'

type FooterColumn = {
  heading: string
  links: ReadonlyArray<{ label: string; href: string }>
}

type SiteFooterProps = {
  siteSettings: {
    legalCompanyName?: string | null
    registeredAddress?: string | null
    businessEmail?: string | null
    phone?: string | null
    registrationNumbers?: ReadonlyArray<{ label: string; value: string }> | null
    socialLinks?: ReadonlyArray<{ platform: string; url: string }> | null
  } | null
  footer: {
    columns?: ReadonlyArray<FooterColumn> | null
    legalNote?: string | null
  } | null
  verticals: ReadonlyArray<{ slug: string; entry: { name: string } }>
}

export function SiteFooter({ siteSettings, footer, verticals }: SiteFooterProps) {
  const isDev = process.env.NODE_ENV !== 'production'
  const hasLegalName = Boolean(siteSettings?.legalCompanyName?.trim())
  const hasAddress = Boolean(siteSettings?.registeredAddress?.trim())
  const hasEmail = Boolean(siteSettings?.businessEmail?.trim())

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-canvas)] py-14 text-sm text-[var(--color-ink-muted)]">
      <div className="mx-auto w-full max-w-[var(--container-max)] space-y-10 px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <p className="font-semibold text-[var(--color-ink)]">
              {siteSettings?.legalCompanyName || 'OGS Softwares'}
            </p>
            {hasAddress && (
              <p className="max-w-[44ch] whitespace-pre-line">{siteSettings?.registeredAddress}</p>
            )}
            {hasEmail && (
              <p>
                <SiteLink href={`mailto:${siteSettings?.businessEmail}`}>
                  {siteSettings?.businessEmail}
                </SiteLink>
              </p>
            )}
            {siteSettings?.phone && <p>{siteSettings.phone}</p>}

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

            {isDev && (!hasLegalName || !hasAddress || !hasEmail) && (
              <div className="pt-2">
                <MissingMarker
                  item="Company legal name, registered address, or business email"
                  target="content/settings/site-settings.yaml"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <p className="font-medium text-[var(--color-ink)]">Verticals</p>
            <ul className="space-y-2">
              {verticals.map((v) => (
                <li key={v.slug}>
                  <SiteLink href={`/verticals/${v.slug}`} variant="nav">
                    {v.entry.name}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            {footer?.columns && footer.columns.length > 0 ? (
              footer.columns.map((col) => (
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
              ))
            ) : (
              <>
                <p className="font-medium text-[var(--color-ink)]">Company</p>
                <ul className="space-y-2">
                  <li>
                    <SiteLink href="/about" variant="nav">
                      About
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/projects" variant="nav">
                      Projects
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/partnerships" variant="nav">
                      Partnerships
                    </SiteLink>
                  </li>
                  <li>
                    <SiteLink href="/contact" variant="nav">
                      Contact
                    </SiteLink>
                  </li>
                </ul>
              </>
            )}

            {siteSettings?.socialLinks && siteSettings.socialLinks.length > 0 && (
              <ul className="space-y-2 pt-3">
                {siteSettings.socialLinks.map((social) => (
                  <li key={social.url}>
                    <SiteLink href={social.url} variant="nav" external>
                      {social.platform}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {footer?.legalNote && (
          <p className="border-t border-[var(--color-border)] pt-6 text-xs">
            {footer.legalNote}
          </p>
        )}
      </div>
    </footer>
  )
}
