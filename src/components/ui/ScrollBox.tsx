'use client'

import React, { useEffect, useRef } from 'react'

import { loadGsapCore, onFirstInteraction, shouldReduceMotion } from '@/lib/gsap-loader'

type ScrollBoxProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  y?: number
  scale?: number
  start?: string
}

export function ScrollBox({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  y = 36,
  scale = 0.965,
  start = 'top 88%',
}: ScrollBoxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || shouldReduceMotion()) return undefined

    let cancelled = false
    let tween: { scrollTrigger?: { kill: () => void }; kill: () => void } | null = null
    let observer: IntersectionObserver | null = null
    let cancelInteraction: (() => void) | null = null

    const initAnimation = async () => {
      const { gsap } = await loadGsapCore()
      if (cancelled || !el.isConnected) return
      tween = gsap.fromTo(
        el,
        { opacity: 0, y, scale, willChange: 'transform, opacity' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
            fastScrollEnd: true,
          },
        },
      )
    }

    cancelInteraction = onFirstInteraction(() => {
      if (cancelled) return
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              observer?.disconnect()
              observer = null
              void initAnimation()
            }
          },
          { rootMargin: '180px 0px' },
        )
        observer.observe(el)
      } else {
        void initAnimation()
      }
    })

    return () => {
      cancelled = true
      cancelInteraction?.()
      observer?.disconnect()
      tween?.scrollTrigger?.kill()
      tween?.kill()
    }
  }, [delay, duration, y, scale, start])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
