import dynamic from 'next/dynamic'
import Link from 'next/link'
import React from 'react'

import './not-found.css'

const NotFoundParallax = dynamic(() =>
  import('./NotFoundParallax').then((mod) => mod.NotFoundParallax),
)

const SECTION_LINKS = [
  { label: 'What We Build', href: '/#what-we-build' },
  { label: 'About OGS', href: '/about' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
] as const

export function NotFoundExperience() {
  const rootId = 'ogs-404-stage'

  return (
    <section
      id={rootId}
      className="ogs-404-root"
      aria-labelledby="ogs-404-heading"
    >
      <div className="ogs-404-grid" aria-hidden="true" />
      <div className="ogs-404-glow" aria-hidden="true" />
      <NotFoundParallax targetId={rootId} />

      <div className="ogs-404-stage ogs-404-enter">
        <div className="ogs-badge">
          <span className="ogs-badge-pill">
            <span className="ogs-badge-dot" aria-hidden="true" />
            <span>Status 404</span>
          </span>
          <span className="ogs-badge-text">Unindexed route</span>
        </div>

        <div className="ogs-404-frame">
          <div className="ogs-404-numeral-wrap" aria-hidden="true">
            <span className="ogs-404-numeral">4</span>
            <span className="ogs-404-zero">
              <span className="ogs-404-zero-dot" />
            </span>
            <span className="ogs-404-numeral">4</span>
          </div>

          <div className="ogs-404-meta-row" aria-hidden="true">
            <span className="ogs-404-chip font-code">ERR_ROUTE_NOT_FOUND</span>
            <span className="ogs-404-chip">OGS Softwares</span>
          </div>
        </div>

        <h1 id="ogs-404-heading" className="ogs-404-title">
          This route isn&apos;t in the blueprint.
        </h1>

        <p className="ogs-404-copy">
          Even a 50-project roadmap has an occasional dead end. The page you requested
          has moved, expired, or never existed.
        </p>

        <div className="ogs-404-actions">
          <Link href="/" className="ogs-btn-dark">
            <span>Return to homepage</span>
            <svg className="ogs-btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link href="/contact" className="ogs-btn-light">
            Contact Us
          </Link>
        </div>

        <nav className="ogs-404-links" aria-label="Main site sections">
          {SECTION_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="ogs-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
