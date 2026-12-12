'use client'

import React from 'react'

import { FloatingNavbar } from '@/components/layout/FloatingNavbar'
import type { NavLinkItem } from '@/lib/site-data'

type SiteHeaderProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
}

export function SiteHeader({ brandLogoPath, navItems }: SiteHeaderProps) {
  return (
    <div id="top" className="w-full px-4 pt-4 md:px-6 md:pt-5">
      <FloatingNavbar brandLogoPath={brandLogoPath} navItems={navItems} />
    </div>
  )
}
