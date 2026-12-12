'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export function SmoothScroll() {
  const lenisRef = useRef<{ resize: () => void; destroy: () => void } | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    let cancelled = false
    let cleanupFn: (() => void) | null = null

    const init = async () => {
      if (cancelled || lenisRef.current) return

      const { default: Lenis } = await import('lenis')
      if (cancelled || lenisRef.current) return

      const lenis = new Lenis({
        lerp: 0.16,
        smoothWheel: true,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.1,
        autoRaf: true,
        anchors: {
          offset: -96,
        },
      })

      lenisRef.current = lenis

      const onScroll = () => {
        window.__ogsScrollTriggerUpdate?.()
      }
      lenis.on('scroll', onScroll)

      cleanupFn = () => {
        lenis.off('scroll', onScroll)
        lenis.destroy()
        lenisRef.current = null
      }
    }

    const triggerInit = () => {
      void init()
    }

    window.addEventListener('wheel', triggerInit, { passive: true, once: true })
    window.addEventListener('touchstart', triggerInit, { passive: true, once: true })
    window.addEventListener('scroll', triggerInit, { passive: true, once: true })

    return () => {
      cancelled = true
      window.removeEventListener('wheel', triggerInit)
      window.removeEventListener('touchstart', triggerInit)
      window.removeEventListener('scroll', triggerInit)
      cleanupFn?.()
    }
  }, [])

  useEffect(() => {
    lenisRef.current?.resize()
  }, [pathname])

  return null
}
