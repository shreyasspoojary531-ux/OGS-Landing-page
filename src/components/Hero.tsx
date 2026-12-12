import Link from 'next/link'
import React from 'react'

type HeroProps = {
  supportingCopy?: string | null
  mobileSupportingCopy?: string | null
}

const DEFAULT_SUPPORTING_COPY =
  'OGS Softwares builds products, platforms and solutions across gaming, artificial intelligence, software, applications and emerging industries. We bring people, technology and ideas together to create useful experiences, support businesses and open new possibilities.'

const DEFAULT_MOBILE_SUPPORTING_COPY =
  'OGS Softwares builds products and solutions across gaming, AI, software and emerging industries.'

export function Hero({ supportingCopy, mobileSupportingCopy }: HeroProps) {
  const fullCopy = supportingCopy || DEFAULT_SUPPORTING_COPY
  const shortCopy = mobileSupportingCopy || DEFAULT_MOBILE_SUPPORTING_COPY

  return (
    <section className="hero-root" aria-label="Hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-radial-wash" aria-hidden="true" />
      <div className="hero-bottom-fade" aria-hidden="true" />

      <div className="hero-shell">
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
              <span className="hero-subtitle-desktop">{fullCopy}</span>
              <span className="hero-subtitle-mobile">{shortCopy}</span>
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
