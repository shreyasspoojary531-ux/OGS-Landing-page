'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { NavLinkItem } from '@/lib/site-data'

const SafeImage = dynamic(() =>
  import('@/components/ui/SafeImage').then((mod) => mod.SafeImage),
)

type FloatingNavbarProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
}

export function FloatingNavbar({ brandLogoPath, navItems }: FloatingNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)')
    const onResizeDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false)
    }
    mqDesktop.addEventListener('change', onResizeDesktop)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      mqDesktop.removeEventListener('change', onResizeDesktop)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const desktopLinks =
    navItems.length > 0
      ? navItems.slice(0, 3)
      : [
          { label: 'What We Build', href: '/#what-we-build' },
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ]

  const defaultBrandMark = (
    <svg className="ogs-brand-svg" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 4.5L19.6 18.8H15.3L12 12.1L8.7 18.8H4.4L12 4.5Z"
        fill="currentColor"
      />
      <circle cx="12" cy="17.6" r="1.7" fill="currentColor" />
    </svg>
  )

  return (
    <header className="ogs-nav-wrap">
      <div className="ogs-nav-pill">
        <Link href="/" className="ogs-brand" aria-label="OGS Softwares">
          <span className="ogs-brand-badge" aria-hidden="true">
            {brandLogoPath ? (
              <SafeImage
                src={brandLogoPath}
                alt="OGS Softwares"
                width={18}
                height={18}
                className="ogs-brand-img"
                priority
                fallback={defaultBrandMark}
              />
            ) : (
              defaultBrandMark
            )}
          </span>
          <span className="ogs-brand-text">OGS Softwares</span>
        </Link>

        <nav className="ogs-nav-links" aria-label="Primary">
          {desktopLinks.map((item) => (
            <Link key={item.href} href={item.href} className="ogs-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ogs-nav-right">
          <Link href="/contact" className="ogs-btn-dark ogs-btn-dark--nav">
            <span>Contact Us</span>
          </Link>
          <button
            type="button"
            className={`ogs-burger ${menuOpen ? 'is-open' : ''}`}
            aria-controls="ogs-mobile-drawer"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="ogs-burger-bar" />
            <span className="ogs-burger-bar" />
            <span className="ogs-burger-bar" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="ogs-mobile-drawer"
          className="ogs-mobile-drawer"
          aria-label="Mobile navigation"
        >
          <Link
            href="/"
            className="ogs-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          {desktopLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ogs-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ogs-btn-dark mt-1.5"
            onClick={() => setMenuOpen(false)}
          >
            <span>Contact Us</span>
          </Link>
        </nav>
      )}
    </header>
  )
}
