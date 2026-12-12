'use client'

import Link from 'next/link'
import React from 'react'

import { FloatingNavbar } from '@/components/layout/FloatingNavbar'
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
  return (
    <section className="hero-root" aria-label="Hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-radial-wash" aria-hidden="true" />
      <div className="hero-bottom-fade" aria-hidden="true" />

      <div className="hero-shell">
        <FloatingNavbar brandLogoPath={brandLogoPath} navItems={navItems} />

        <div className="hero-stage">
          <div className="hero-center" id="top">
            <div className="ogs-badge">
              <span className="ogs-badge-pill">
                <span className="ogs-badge-dot" aria-hidden="true" />
                <span>Live target</span>
              </span>
              <span className="ogs-badge-text">Games, software &amp; AI systems.</span>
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
              <Link href="/#what-we-build" className="ogs-btn-dark">
                <span>Explore What We Build</span>
                <svg
                  className="ogs-btn-arrow"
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
              <Link href="/contact" className="ogs-btn-light">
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
