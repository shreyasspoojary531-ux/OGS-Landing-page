import Link from 'next/link'
import React from 'react'

import { FooterSocialLinks, type SocialLinkItem } from '@/components/layout/FooterSocialLinks'
import { ObfuscatedEmail } from '@/components/ui/ObfuscatedEmail'
import { encodeEmail } from '@/lib/email-obfuscation'

const DEFAULT_SOCIAL_LINKS: ReadonlyArray<SocialLinkItem> = [
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/ogssoftwares?evlk=MWNkZ2N4aGo1ZTJidg==',
  },
  {
    platform: 'Reddit',
    url: 'https://www.reddit.com/u/OGSSoftwares/s/txHZJ3Dxsu',
  },
  {
    platform: 'Facebook',
    url: 'https://www.facebook.com/share/1ARiQv3oFv/?mibextid=wwXIfr',
  },
  {
    platform: 'X',
    url: 'https://x.com/ogssoftwares?s=11',
  },
]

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
    socialLinks?: ReadonlyArray<SocialLinkItem> | null
  } | null
  footer: {
    columns?: ReadonlyArray<FooterColumn> | null
    legalNote?: string | null
  } | null
}

export function SiteFooter({ siteSettings, footer }: SiteFooterProps) {
  const links =
    footer?.columns && footer.columns[0]?.links?.length
      ? footer.columns[0].links
      : [
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'What We Build', href: '/#what-we-build' },
          { label: 'Contact', href: '/contact' },
        ]

  const socialLinks =
    siteSettings?.socialLinks && siteSettings.socialLinks.length > 0
      ? siteSettings.socialLinks
      : DEFAULT_SOCIAL_LINKS

  return (
    <footer className="border-t border-black/[0.06] bg-[#fafafa] pt-12 pb-8 md:pt-14">
      <div className="mx-auto w-full max-w-[72rem] px-4 md:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.9375rem] font-medium tracking-[-0.01em] text-[#18181b] transition-colors hover:text-[#4663ff]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {siteSettings?.legalCompanyName && (
            <span className="text-[0.8125rem] text-[#71717a]">
              {siteSettings.legalCompanyName}
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex flex-col gap-2 text-[0.84375rem] text-[#52525b] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            {siteSettings?.businessEmail && (
              <ObfuscatedEmail
                codes={encodeEmail(siteSettings.businessEmail)}
                prefix="Email: "
                fallbackLabel="Email: contact via enquiry form"
                className="transition-colors hover:text-[#18181b]"
              />
            )}
            {siteSettings?.phone && (
              <a
                href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-[#18181b]"
              >
                Phone: {siteSettings.phone}
              </a>
            )}
            {siteSettings?.publicLocation && <span>{siteSettings.publicLocation}</span>}
            {siteSettings?.registeredAddress && <span>{siteSettings.registeredAddress}</span>}
          </div>

          <div className="flex items-center md:justify-end">
            <FooterSocialLinks links={socialLinks} />
          </div>
        </div>

        <div className="mt-10 overflow-hidden text-center md:mt-16" aria-hidden="true">
          <div className="ogs-footer-watermark">OGS Softwares</div>
        </div>

        <div className="mt-4 flex flex-col items-start gap-2.5 border-t border-black/[0.05] pt-6 text-[0.78125rem] text-[#71717a] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteSettings?.legalCompanyName || 'OGS Softwares'}.{' '}
            {footer?.legalNote || 'Technology for Everyone. Solutions for Every Industry.'}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 font-medium text-[#52525b] transition-colors hover:text-[#18181b]"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-150 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
