'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import { SiteLink } from '@/components/ui/SiteLink'
import type { NavLinkItem } from '@/lib/site-data'

type SiteHeaderProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
}

export function SiteHeader({ brandLogoPath, navItems }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-canvas)]">
      <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--color-ink)]"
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

        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-ink)] md:hidden"
          aria-controls="subpage-nav"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id="subpage-nav"
          aria-label="Primary"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 border-t border-[var(--color-border)] pt-4 md:flex md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-6 md:border-t-0 md:pt-0`}
        >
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
