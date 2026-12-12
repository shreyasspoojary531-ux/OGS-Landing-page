'use client'

import React, { useEffect, useRef, useState } from 'react'

type RevealProps = {
  children: React.ReactNode
  delayMs?: number
  className?: string
}

export function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    }

    const revealIfPastOrInView = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true)
        return true
      }
      return false
    }

    if (revealIfPastOrInView()) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
          setVisible(true)
          observer.disconnect()
          window.removeEventListener('scroll', onScroll)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    )

    const onScroll = () => {
      if (revealIfPastOrInView()) {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }

    observer.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`ogs-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  )
}
