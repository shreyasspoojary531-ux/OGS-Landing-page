'use client'

import { useEffect } from 'react'

type NotFoundParallaxProps = {
  targetId: string
}

/**
 * Lightweight cursor-reactive parallax & visibility-pause controller for the 404 stage.
 * Animates only CSS custom properties mapped to transform/opacity and pauses when hidden.
 */
export function NotFoundParallax({ targetId }: NotFoundParallaxProps) {
  useEffect(() => {
    const root = document.getElementById(targetId)
    if (!root) return

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const syncVisibility = () => {
      root.setAttribute('data-tab-hidden', document.hidden ? 'true' : 'false')
    }
    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)

    if (motionQuery?.matches) {
      return () => {
        document.removeEventListener('visibilitychange', syncVisibility)
      }
    }

    let raf = 0
    let targetX = 0
    let targetY = 0
    let glowX = 50
    let glowY = 42

    const commit = () => {
      raf = 0
      if (document.hidden) return
      root.style.setProperty('--px', targetX.toFixed(3))
      root.style.setProperty('--py', targetY.toFixed(3))
      root.style.setProperty('--glow-x', `${glowX.toFixed(1)}%`)
      root.style.setProperty('--glow-y', `${glowY.toFixed(1)}%`)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (document.hidden || motionQuery?.matches) return
      const rect = root.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = (e.clientX - rect.left) / rect.width
      const ny = (e.clientY - rect.top) / rect.height
      targetX = Math.max(-1, Math.min(1, (nx - 0.5) * 2))
      targetY = Math.max(-1, Math.min(1, (ny - 0.5) * 2))
      glowX = Math.max(10, Math.min(90, nx * 100))
      glowY = Math.max(10, Math.min(90, ny * 100))
      if (!raf) raf = window.requestAnimationFrame(commit)
    }

    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
      glowX = 50
      glowY = 42
      if (!raf) raf = window.requestAnimationFrame(commit)
    }

    root.addEventListener('pointermove', onPointerMove, { passive: true })
    root.addEventListener('pointerleave', onPointerLeave, { passive: true })

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', syncVisibility)
      root.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [targetId])

  return null
}
