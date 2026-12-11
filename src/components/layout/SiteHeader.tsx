import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { NavLinkItem } from '@/lib/site-data'
import { SiteLink } from '@/components/ui/SiteLink'

type SiteHeaderProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
}

export function SiteHeader({ brandLogoPath, navItems }: SiteHeaderProps) {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-canvas)]">
      <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--color-ink)]"
        >
          {brandLogoPath && (
            <Image
              src={brandLogoPath}
              alt="OGS Softwares"
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
          )}
          <span>OGS Softwares</span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-5">
          {navItems.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              variant="nav"
              external={item.openInNewTab}
            >
              {item.label}
            </SiteLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
