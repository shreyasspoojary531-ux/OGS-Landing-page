'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import type { NavLinkItem } from '@/lib/site-data'
import './hero.css'

type HeroVerticalItem = {
  slug: string
  name: string
  status: string
  hasRoadmap: boolean
}

type HeroPlatformItem = {
  slug: string
  name: string
  group: string
  status: string
}

type HeroProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
  verticalCount: number
  platformCount: number
  publishedProjectCount: number
  annualProjectTarget: number
  roadmapHref: string
  verticals: HeroVerticalItem[]
  platforms: HeroPlatformItem[]
}

const SHORT_VERTICAL_NAMES: Record<string, string> = {
  gaming: 'Gaming',
  software: 'Software',
  ai: 'AI & Tech',
  enterprise: 'Enterprise',
}

const VERTICAL_SCOPE_TAGS: Record<string, string> = {
  gaming: 'Playables',
  software: 'B2B SaaS',
  ai: 'AI Systems',
  enterprise: 'B2B & Gov',
}

const VERTICAL_CODES: Record<string, string> = {
  gaming: 'OG-001',
  software: 'SW-01',
  ai: 'AI-01',
  enterprise: 'ENT-01',
}

export function Hero({
  brandLogoPath,
  navItems,
  verticalCount,
  platformCount,
  publishedProjectCount,
  annualProjectTarget,
  roadmapHref,
  verticals,
  platforms,
}: HeroProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'verticals' | 'platforms'>('overview')
  const [searchQuery, setSearchQuery] = useState('')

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

  const paddedTarget = String(annualProjectTarget).padStart(3, '0')
  const compactNavLinks = [
    { label: 'Verticals', href: '/verticals' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
  ]

  const filteredVerticals = verticals.filter((v) => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    const shortName = (SHORT_VERTICAL_NAMES[v.slug] ?? v.name).toLowerCase()
    return shortName.includes(q) || v.name.toLowerCase().includes(q) || v.status.toLowerCase().includes(q)
  })

  const filteredPlatforms = platforms.filter((p) => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    return p.name.toLowerCase().includes(q) || p.group.toLowerCase().includes(q)
  })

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
                      d="M12 4.2L19.4 18.4H15.3L12 11.9L8.7 18.4H4.6L12 4.2Z"
                      fill="currentColor"
                    />
                    <circle cx="12" cy="17.2" r="1.65" fill="currentColor" />
                  </svg>
                )}
              </span>
              <span className="hero-brand-text">OGS</span>
            </Link>

            <nav className="hero-nav-links" aria-label="Primary">
              {compactNavLinks.map((item) => (
                <Link key={item.href} href={item.href} className="hero-nav-link">
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hero-nav-right">
              <Link href="/partnerships" className="hero-nav-cta">
                Send enquiry
              </Link>
              <button
                type="button"
                className="hero-burger"
                aria-controls="hero-mobile-drawer"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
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
              {navItems.map((item) => (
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
                href="/projects"
                className="hero-mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                href="/partnerships"
                className="hero-mobile-cta"
                onClick={() => setMenuOpen(false)}
              >
                Send enquiry
              </Link>
            </nav>
          )}
        </header>

        <div className="hero-center" id="top">
          <div className="hero-badge">
            <span className="hero-badge-pill">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>Live target</span>
            </span>
            <span className="hero-badge-text">Games, software, AI and enterprise.</span>
          </div>

          <h1 className="hero-title">
            <span>Games. Software,</span>
            <span>AI &amp; Enterprise.</span>
          </h1>

          <p className="hero-subtitle">
            OGS Softwares builds games, business software, and AI systems — starting with{' '}
            {annualProjectTarget} gaming projects from OG-001 to OG-{paddedTarget}.
          </p>

          <div className="hero-actions">
            <Link href="/partnerships" className="hero-btn-primary">
              <span>Send enquiry</span>
              <svg
                className="hero-btn-arrow"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link href={roadmapHref} className="hero-btn-secondary">
              View roadmap
            </Link>
          </div>

          <p className="hero-trust">
            {verticalCount} operating verticals and {platformCount} target gaming platforms.
          </p>
        </div>

        <div className="hero-showcase-wrap" aria-label="OGS Softwares overview preview">
          <div className="hero-showcase-bezel">
            <div className="hero-showcase-window">
              <aside className="dash-sidebar" aria-label="Preview navigation">
                <div className="dash-workspace">
                  <span className="dash-workspace-left">
                    <span className="dash-workspace-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 4.2L19.4 18.4H15.3L12 11.9L8.7 18.4H4.6L12 4.2Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                    <span className="dash-workspace-name">OGS</span>
                  </span>
                  <svg className="dash-chev" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M5.5 6.5L8 4L10.5 6.5M5.5 9.5L8 12L10.5 9.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="dash-nav-group">
                  <button
                    type="button"
                    className="dash-nav-item"
                    onClick={() => setActiveTab('overview')}
                  >
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <span>Search</span>
                    <span className="dash-key">/</span>
                  </button>
                  <Link href="/verticals/gaming/roadmap" className="dash-nav-item">
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M5.5 6H10.5M5.5 9.5H8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <span>Roadmap</span>
                  </Link>
                  <Link href="/projects" className="dash-nav-item">
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M5.5 4.2L11.8 8L5.5 11.8V4.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                    </svg>
                    <span>Projects</span>
                  </Link>
                </div>

                <div className="dash-divider" />

                <div className="dash-nav-group">
                  <button
                    type="button"
                    className={`dash-nav-item ${activeTab === 'overview' ? 'is-active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                  >
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                    <span>Dashboard</span>
                  </button>
                  <button
                    type="button"
                    className={`dash-nav-item ${activeTab === 'verticals' ? 'is-active' : ''}`}
                    onClick={() => setActiveTab('verticals')}
                  >
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 12V8.5M8 12V4.5M13 12V6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <span>Verticals</span>
                  </button>
                  <button
                    type="button"
                    className={`dash-nav-item ${activeTab === 'platforms' ? 'is-active' : ''}`}
                    onClick={() => setActiveTab('platforms')}
                  >
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="5.5" r="2.2" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M3.5 13C4.2 10.8 6 9.8 8 9.8C10 9.8 11.8 10.8 12.5 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <span>Platforms</span>
                  </button>
                  <Link href="/about" className="dash-nav-item">
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="4.5" cy="5" r="1.5" stroke="currentColor" strokeWidth="1.3" />
                      <circle cx="11.5" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M6 5H9C10.4 5 11.5 6.1 11.5 7.5V9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <span>About</span>
                  </Link>
                  <Link href="/leadership" className="dash-nav-item">
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M8 2.5L13 5.2L8 8L3 5.2L8 2.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                      <path d="M3 8.5L8 11.2L13 8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Leadership</span>
                  </Link>
                  <Link href="/partnerships" className="dash-nav-item">
                    <svg className="dash-nav-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="2.5" y="3.5" width="11" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.3" />
                      <path d="M6 7.2H10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <span>Partnerships</span>
                  </Link>
                </div>

                <Link href={roadmapHref} className="dash-sidebar-foot">
                  <span className="dash-foot-badge" aria-hidden="true">
                    <svg viewBox="0 0 14 14" fill="none">
                      <rect x="2" y="2" width="10" height="10" rx="2.5" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="dash-foot-label">Gaming OG-001</span>
                  <svg className="dash-foot-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M4.5 3.5L7.5 6L4.5 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </aside>

              <div className="dash-main">
                <div className="dash-topbar">
                  <div className="dash-breadcrumb">
                    <svg className="dash-top-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                    <span>Dashboard</span>
                  </div>
                  <span className="dash-updated">Synced from CMS</span>
                </div>

                <div className="dash-heading-row">
                  <span className="dash-greeting">OGS Overview</span>
                  <div className="dash-heading-actions">
                    <Link href={roadmapHref} className="dash-btn-outline">
                      <svg className="dash-btn-ico" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M8 10.5V3.5M5.5 6L8 3.5L10.5 6M3.5 12.5H12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>Roadmap</span>
                    </Link>
                    <Link href="/partnerships" className="dash-btn-solid">
                      <span>+ Send enquiry</span>
                    </Link>
                  </div>
                </div>

                <div className="dash-kpi-grid">
                  <div className="dash-kpi-card">
                    <div className="dash-kpi-meta">
                      <span className="dash-kpi-label">Verticals</span>
                      <span className="dash-kpi-value">{verticalCount}</span>
                    </div>
                    <span className="dash-kpi-chip" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none">
                        <path d="M4.5 5.5H11.5M4.5 8H11.5M4.5 10.5H8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </div>

                  <div className="dash-kpi-card">
                    <div className="dash-kpi-meta">
                      <span className="dash-kpi-label">Annual target</span>
                      <span className="dash-kpi-value">{annualProjectTarget}</span>
                    </div>
                    <span className="dash-kpi-chip" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none">
                        <path d="M4.5 8.5L7 11L11.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>

                  <div className="dash-kpi-card">
                    <div className="dash-kpi-meta">
                      <span className="dash-kpi-label">Platforms</span>
                      <span className="dash-kpi-value">{platformCount}</span>
                    </div>
                    <span className="dash-kpi-chip" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none">
                        <rect x="3.5" y="4.5" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                        <path d="M6 11.5H10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    </span>
                  </div>

                  <div className="dash-kpi-card">
                    <div className="dash-kpi-meta">
                      <span className="dash-kpi-label">Published</span>
                      <span className="dash-kpi-value">{publishedProjectCount}</span>
                    </div>
                    <span className="dash-kpi-chip dash-kpi-chip--dot" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none">
                        <rect x="4" y="3.5" width="8" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                        <path d="M6.2 6.5H9.8M6.2 9H8.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                      <span className="dash-kpi-notif" />
                    </span>
                  </div>
                </div>

                <div className="dash-panels">
                  <div className="dash-panel">
                    <div className="dash-panel-head">
                      <div>
                        <div className="dash-panel-title">Pipeline capacity</div>
                        <div className="dash-panel-legend">
                          <span className="dash-legend-item">
                            <span className="dash-legend-line dash-legend-line--solid" />
                            <span>Target</span>
                          </span>
                          <span className="dash-legend-item">
                            <span className="dash-legend-line dash-legend-line--dashed" />
                            <span>Slots</span>
                          </span>
                        </div>
                      </div>
                      <span className="dash-range-pill">
                        <svg className="dash-range-ico" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <rect x="2" y="2.8" width="10" height="9" rx="1.6" stroke="currentColor" strokeWidth="1.2" />
                          <path d="M4.5 1.8V3.6M9.5 1.8V3.6M2 5.6H12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                        <span>OG-001 – {paddedTarget}</span>
                      </span>
                    </div>

                    <div className="dash-chart-wrap" aria-hidden="true">
                      <svg viewBox="0 0 240 122" className="dash-chart-svg">
                        <text x="2" y="14" className="dash-axis-label">50</text>
                        <line x1="22" y1="11" x2="236" y2="11" stroke="#EAECEF" strokeWidth="1" />

                        <text x="2" y="48" className="dash-axis-label">30</text>
                        <line x1="22" y1="45" x2="236" y2="45" stroke="#EAECEF" strokeWidth="1" />

                        <text x="2" y="82" className="dash-axis-label">15</text>
                        <line x1="22" y1="79" x2="236" y2="79" stroke="#EAECEF" strokeWidth="1" />

                        <text x="6" y="114" className="dash-axis-label">0</text>
                        <line x1="22" y1="111" x2="236" y2="111" stroke="#EAECEF" strokeWidth="1" />

                        <path
                          d="M24 88 C46 88, 54 88, 68 68 C82 48, 108 48, 122 48 C136 48, 142 78, 156 78 C170 78, 178 42, 198 42 C214 42, 222 60, 234 60"
                          fill="none"
                          stroke="#D4D4D8"
                          strokeWidth="1.35"
                        />
                        <path
                          d="M24 96 C46 96, 54 52, 70 52 C86 52, 104 82, 122 82 C140 82, 146 32, 168 32 C190 32, 196 68, 214 68 C224 68, 228 56, 234 56"
                          fill="none"
                          stroke="#27272A"
                          strokeWidth="1.5"
                          strokeDasharray="3.2 2.6"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="dash-panel">
                    <div className="dash-panel-head">
                      <div className="dash-panel-title">
                        {activeTab === 'platforms' ? 'Gaming platforms' : 'Operating verticals'}
                      </div>
                      <label className="dash-search-box">
                        <svg className="dash-search-ico" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <circle cx="6.2" cy="6.2" r="3.8" stroke="currentColor" strokeWidth="1.2" />
                          <path d="M9.2 9.2L11.8 11.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search"
                          aria-label="Filter preview rows"
                          className="dash-search-input"
                        />
                      </label>
                    </div>

                    <div className="dash-table">
                      <div className="dash-table-head">
                        <span>{activeTab === 'platforms' ? 'Platform' : 'Vertical'}</span>
                        <span>{activeTab === 'platforms' ? 'Group' : 'Focus'}</span>
                        <span>Status</span>
                        <span className="text-right">Ref</span>
                      </div>

                      {activeTab === 'platforms'
                        ? filteredPlatforms.slice(0, 4).map((p, idx) => (
                            <div key={p.slug} className="dash-table-row">
                              <span className="dash-cell-primary">
                                <span className="dash-row-ico" aria-hidden="true">
                                  <svg viewBox="0 0 12 12" fill="none">
                                    <rect x="2" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.1" />
                                  </svg>
                                </span>
                                <span className="dash-truncate">{p.name}</span>
                              </span>
                              <span className="dash-cell-muted">{p.group}</span>
                              <span>
                                <span className="dash-status-pill">
                                  {p.status === 'active' ? 'Active' : 'Pipeline'}
                                </span>
                              </span>
                              <span className="dash-cell-time">0{idx + 1}</span>
                            </div>
                          ))
                        : filteredVerticals.slice(0, 4).map((v) => {
                            const isPriority = v.status === 'priority'
                            const shortName = SHORT_VERTICAL_NAMES[v.slug] ?? v.name
                            const scope = VERTICAL_SCOPE_TAGS[v.slug] ?? 'CMS'
                            const refCode = VERTICAL_CODES[v.slug] ?? v.slug.slice(0, 4).toUpperCase()
                            return (
                              <Link
                                key={v.slug}
                                href={`/verticals/${v.slug}`}
                                className="dash-table-row"
                              >
                                <span className="dash-cell-primary">
                                  <span className="dash-row-ico" aria-hidden="true">
                                    <svg viewBox="0 0 12 12" fill="none">
                                      <rect x="2" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.1" />
                                      <path d="M4 5H8M4 7H6.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
                                    </svg>
                                  </span>
                                  <span className="dash-truncate">{shortName}</span>
                                </span>
                                <span className="dash-cell-muted dash-truncate">{scope}</span>
                                <span>
                                  <span
                                    className={`dash-status-pill ${isPriority ? 'dash-status-pill--priority' : ''}`}
                                  >
                                    {isPriority && <span className="dash-status-dot" aria-hidden="true" />}
                                    <span>{isPriority ? 'Priority' : 'Active'}</span>
                                  </span>
                                </span>
                                <span className="dash-cell-time">{refCode}</span>
                              </Link>
                            )
                          })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
