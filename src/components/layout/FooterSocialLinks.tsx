'use client'

import React, { useEffect, useRef, useState } from 'react'

export type SocialLinkItem = {
  platform: string
  url: string
}

type PlatformKey = 'instagram' | 'reddit' | 'facebook' | 'x' | 'default'

function normalizePlatform(platform: string): PlatformKey {
  const value = platform.trim().toLowerCase()
  if (value.includes('instagram')) return 'instagram'
  if (value.includes('reddit')) return 'reddit'
  if (value.includes('facebook')) return 'facebook'
  if (value === 'x' || value.includes('twitter')) return 'x'
  return 'default'
}

function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function SocialPlatformIcon({ platform }: { platform: PlatformKey }) {
  switch (platform) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5.2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" />
        </svg>
      )
    case 'reddit':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 8.2L13.5 3.9L16.7 4.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="4.9" r="1.35" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5.6 10.6a2.1 2.1 0 1 0-1.1 3.7M18.4 10.6a2.1 2.1 0 1 1 1.1 3.7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <ellipse
            cx="12"
            cy="13.9"
            rx="7.3"
            ry="5.3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="9.4" cy="13.3" r="1.15" fill="currentColor" />
          <circle cx="14.6" cy="13.3" r="1.15" fill="currentColor" />
          <path
            d="M9.3 16.1c1.45 1.1 3.95 1.1 5.4 0"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.6 20.5v-7.2h2.42l.38-2.85h-2.8V8.64c0-.83.23-1.4 1.43-1.4h1.52V4.7c-.26-.04-1.17-.11-2.22-.11-2.2 0-3.71 1.34-3.71 3.81v2.05H8.2v2.85h2.42v7.2h2.98z" />
        </svg>
      )
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M14 5h5v5M10 14L19 5M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

export function FooterSocialLinks({
  links,
}: {
  links: ReadonlyArray<SocialLinkItem>
}) {
  const dockRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  const validLinks = links.filter(
    (item) => Boolean(item.platform?.trim()) && isSafeExternalUrl(item.url),
  )

  useEffect(() => {
    const el = dockRef.current
    if (!el) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      const frame = requestAnimationFrame(() => {
        setReduceMotion(true)
        setVisible(true)
      })
      return () => cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.98) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (validLinks.length === 0) return null

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const target = e.currentTarget
    const rect = target.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    target.style.setProperty('--mx', `${(relX * 6).toFixed(2)}px`)
    target.style.setProperty('--my', `${(relY * 6).toFixed(2)}px`)
  }

  const handlePointerLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget
    target.style.setProperty('--mx', '0px')
    target.style.setProperty('--my', '0px')
  }

  return (
    <div
      ref={dockRef}
      className={`ogs-social-dock ${visible ? 'is-visible' : ''}`}
      role="group"
      aria-label="OGS Softwares social media links"
    >
      {validLinks.map((item, index) => {
        const key = normalizePlatform(item.platform)
        const label = item.platform.trim()
        return (
          <a
            key={`${label}-${item.url}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow OGS Softwares on ${label}`}
            className={`ogs-social-btn ogs-social-btn--${key}`}
            style={
              {
                '--social-delay': `${index * 75}ms`,
              } as React.CSSProperties
            }
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <span className="ogs-social-tooltip" aria-hidden="true">
              {label}
            </span>
            <span className="ogs-social-glow" aria-hidden="true" />
            <span className="ogs-social-icon">
              <SocialPlatformIcon platform={key} />
            </span>
          </a>
        )
      })}
    </div>
  )
}
