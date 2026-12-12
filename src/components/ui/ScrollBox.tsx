'use client'

import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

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

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return

      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.fromTo(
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
    },
    { scope: ref, dependencies: [delay, duration, y, scale, start] },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
