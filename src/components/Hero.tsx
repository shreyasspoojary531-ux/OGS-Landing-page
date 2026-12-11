'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState, useSyncExternalStore } from 'react'

import type { NavLinkItem } from '@/lib/site-data'
import './hero.css'

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4'

type HeroProps = {
  brandLogoPath: string | null
  navItems: NavLinkItem[]
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const getReducedMotionServerSnapshot = () => false

export function Hero({ brandLogoPath, navItems }: HeroProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  )

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 901px)')
    const onResizeDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false)
    }
    mqDesktop.addEventListener('change', onResizeDesktop)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    const appearEls = Array.from(document.querySelectorAll('.hero-root .appear'))
    const handlers: Array<{ el: Element; fn: () => void }> = []
    for (const el of appearEls) {
      const fn = () => el.classList.add('is-in')
      el.addEventListener('animationend', fn, { once: true })
      handlers.push({ el, fn })
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        for (const el of appearEls) {
          const anims = el.getAnimations?.() || []
          const active = anims.some(
            (a) => a.playState === 'running' || a.playState === 'finished',
          )
          if (!active) {
            el.classList.add('is-in')
          }
        }
        const photo = document.querySelector('.hero-photo')
        if (photo) {
          const anims = photo.getAnimations?.() || []
          const active = anims.some(
            (a) => a.playState === 'running' || a.playState === 'finished',
          )
          if (!active) photo.classList.add('is-in')
        }
      })
    })

    return () => {
      mqDesktop.removeEventListener('change', onResizeDesktop)
      window.removeEventListener('keydown', onKeyDown)
      for (const { el, fn } of handlers) {
        el.removeEventListener('animationend', fn)
      }
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const delays = ['0.16s', '0.28s', '0.40s', '0.52s']

  return (
    <section
      className={`hero-root ${menuOpen ? 'menu-open' : ''}`}
      style={{ background: '#000000', color: '#ffffff' }}
      aria-label="Hero"
    >
      <div className="grain" aria-hidden="true" />
      <div className="hero-photo" aria-hidden="true">
        {!reducedMotion && (
          <video
            className="hero-video"
            src={HERO_VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}
      </div>

      <div className="page">
        <div
          className="menu-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />

        <header className="hero-header">
          <Link
            href="/"
            className="hero-logo appear appear--scale"
            style={{ ['--d' as string]: '0.08s' }}
            aria-label="OGS Softwares"
          >
            {brandLogoPath ? (
              <Image
                src={brandLogoPath}
                alt="OGS Softwares"
                width={22}
                height={22}
                className="hero-logo-mark"
                priority
              />
            ) : (
              <svg
                className="hero-logo-mark"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <g transform="rotate(-30 12 12)">
                  <circle cx="7.3" cy="3.2" r="1.45" />
                  <rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8" />
                  <rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8" />
                  <circle cx="16.7" cy="20.8" r="1.45" />
                </g>
              </svg>
            )}
            <span>
              OGS <span className="logo-suffix">Softwares</span>
            </span>
          </Link>

          <nav id="site-nav" className="hero-nav" aria-label="Primary">
            {navItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.openInNewTab ? '_blank' : undefined}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                className={`nav-link appear ${idx % 2 === 0 ? 'appear--scale' : 'appear--soft'}`}
                style={{ ['--d' as string]: delays[idx % delays.length] }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/partnerships"
            className="hero-btn btn-solid header-cta appear appear--scale"
            style={{ ['--d' as string]: '0.34s' }}
          >
            Start for Free
          </Link>

          <button
            type="button"
            className="burger appear appear--scale"
            style={{ ['--d' as string]: '0.34s' }}
            aria-controls="site-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="burger-lines" aria-hidden="true">
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="burger-line" />
            </span>
          </button>
        </header>

        <div className="hero-main" id="top">
          <div className="hero-copy">
            <div
              className="badge appear appear--pop"
              style={{ ['--d' as string]: '0.22s' }}
            >
              <svg
                className="badge-star"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
              </svg>
              <span>Operational AI Infrastructure</span>
            </div>

            <h1 className="hero-h1">
              <span
                className="headline-line appear appear--mask"
                style={{ ['--d' as string]: '0.42s' }}
              >
                Train <em>AI agents</em> on your
              </span>
              <span
                className="headline-line appear appear--mask"
                style={{ ['--d' as string]: '0.62s' }}
              >
                workflows in minutes.
              </span>
            </h1>

            <p
              className="lede appear appear--soft appear--lede"
              style={{ ['--d' as string]: '0.82s' }}
            >
              Deploy adaptive AI agents that learn, execute, and scale operational tasks across your
              business.
            </p>

            <div className="hero-actions">
              <Link
                href="/partnerships"
                className="hero-btn btn-solid appear appear--btn"
                style={{ ['--d' as string]: '0.96s' }}
              >
                Start for Free
              </Link>
              <Link
                href="/projects"
                className="hero-btn btn-ghost appear appear--side"
                style={{ ['--d' as string]: '1.10s' }}
              >
                See it in action
              </Link>
            </div>
          </div>
        </div>

        <div className="stats" role="region" aria-label="Operational metrics">
          <div className="stat appear appear--stat" style={{ ['--d' as string]: '1.12s' }}>
            <svg className="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <linearGradient id="ogs-pill-a" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#3a3a3a" stopOpacity="0.62" />
                </linearGradient>
                <linearGradient id="ogs-pill-b" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3a3a3a" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.62" />
                </linearGradient>
              </defs>
              <rect x="3.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#ogs-pill-a)" />
              <rect x="13.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#ogs-pill-b)" />
              <rect x="9.2" y="10.9" width="5.6" height="2.2" rx="1.1" fill="#4a4a4a" />
            </svg>
            <span>4.2M+ workflows automated</span>
          </div>

          <div className="stat appear appear--stat" style={{ ['--d' as string]: '1.28s' }}>
            <svg className="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#ffffff" />
              <path
                d="M12 7.1v7.4M8.15 12.35L12 16.2l3.85-3.85"
                fill="none"
                stroke="#111111"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>92% reduction in manual operations</span>
          </div>

          <div className="stat appear appear--stat" style={{ ['--d' as string]: '1.44s' }}>
            <svg className="stat-icon-wide" viewBox="0 0 40 22" aria-hidden="true">
              <circle cx="10.2" cy="11" r="9.2" fill="#2b2b2b" />
              <ellipse cx="10.2" cy="12.1" rx="4.15" ry="3.7" fill="#f4f4f4" />
              <polygon points="7,9.2 8.2,6.4 9.8,8.8" fill="#f4f4f4" />
              <polygon points="13.4,9.2 12.2,6.4 10.6,8.8" fill="#f4f4f4" />
              <circle cx="8.9" cy="11.7" r="0.7" fill="#1a1a1a" />
              <circle cx="11.5" cy="11.7" r="0.7" fill="#1a1a1a" />

              <circle cx="20.2" cy="11" r="9.2" fill="#ffffff" />
              <circle cx="18.3" cy="10.1" r="1.7" fill="#111111" />
              <circle cx="22.1" cy="10.1" r="1.7" fill="#111111" />
              <ellipse cx="20.2" cy="12.4" rx="1.1" ry="0.7" fill="#111111" />
              <path d="M18.4 14.1q1.8 1.4 3.6 0" fill="none" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />

              <circle cx="30.2" cy="11" r="9.2" fill="#f26b1d" />
              <text
                x="30.2"
                y="15.1"
                fontSize="12.5"
                fontWeight="700"
                textAnchor="middle"
                fill="#ffffff"
              >
                e
              </text>
            </svg>
            <span>180+ operational teams onboarded</span>
          </div>
        </div>
      </div>
    </section>
  )
}
