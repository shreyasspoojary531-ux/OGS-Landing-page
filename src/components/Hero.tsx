'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { NavLinkItem } from '@/lib/site-data'
import './hero.css'

type HeroProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
  supportingCopy?: string | null
}

export function Hero({
  brandLogoPath,
  navItems,
  supportingCopy,
}: HeroProps) {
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

  return (
    <section className="hero-root" aria-label="Hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-radial-wash" aria-hidden="true" />
      <div className="hero-bottom-fade" aria-hidden="true" />

      <div className="hero-shell">
        <header className="hero-header-wrap">
          <div className="hero-nav-pill">
            <Link href="/" className="hero-brand" aria-label="OGS Softwares">
              <span className="hero-brand-badge" aria-hidden="true">
                {brandLogoPath ? (
                  <Image
                    src={brandLogoPath}
                    alt="OGS Softwares"
                    width={18}
                    height={18}
                    className="hero-brand-img"
                    priority
                  />
                ) : (
                  <svg className="hero-brand-svg" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 4.5L19.6 18.8H15.3L12 12.1L8.7 18.8H4.4L12 4.5Z"
                      fill="currentColor"
                    />
                    <circle cx="12" cy="17.6" r="1.7" fill="currentColor" />
                  </svg>
                )}
              </span>
              <span className="hero-brand-text">OGS Softwares</span>
            </Link>

            <nav className="hero-nav-links" aria-label="Primary">
              {desktopLinks.map((item) => (
                <Link key={item.href} href={item.href} className="hero-nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hero-nav-right">
              <Link href="/contact" className="hero-nav-cta">
                <span>Contact Us</span>
              </Link>
              <button
                type="button"
                className={`hero-burger ${menuOpen ? 'is-open' : ''}`}
                aria-controls="hero-mobile-drawer"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className="hero-burger-bar" />
                <span className="hero-burger-bar" />
                <span className="hero-burger-bar" />
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav
              id="hero-mobile-drawer"
              className="hero-mobile-drawer"
              aria-label="Mobile navigation"
            >
              {desktopLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hero-mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="hero-mobile-cta"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </Link>
            </nav>
          )}
        </header>

        <div className="hero-stage">
          <div className="hero-center" id="top">
            <div className="hero-badge">
              <span className="hero-badge-pill">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>Live target</span>
              </span>
              <span className="hero-badge-text">Games, software &amp; AI systems.</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-top">Building a Diversified Technology</span>
              <span className="hero-title-bottom">Ecosystem for the Future.</span>
            </h1>

            <p className="hero-subtitle">
              {supportingCopy ||
                'OGS Softwares builds products, platforms and solutions across gaming, artificial intelligence, software, applications and emerging industries. We bring people, technology and ideas together to create useful experiences, support businesses and open new possibilities.'}
            </p>

            <div className="hero-actions">
              <Link href="/#what-we-build" className="hero-btn-primary">
                <span>Explore What We Build</span>
                <svg
                  className="hero-btn-arrow"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="/contact" className="hero-btn-secondary">
                Contact Us
              </Link>
            </div>

            <p className="hero-trust">
              Technology for Everyone. Solutions for Every Industry.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
