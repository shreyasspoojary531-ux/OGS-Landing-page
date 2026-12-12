'use client'

import dynamic from 'next/dynamic'
import React, { useEffect, useRef, useState } from 'react'

import type { CurvedLoopProps } from '@/components/ui/CurvedLoop'

const CurvedLoop = dynamic(() => import('@/components/ui/CurvedLoop'), {
  ssr: false,
})

export function CurvedLoopLazy(props: CurvedLoopProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el || visible) return

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [visible])

  return (
    <div ref={hostRef} className="w-full" style={{ minHeight: '9rem' }}>
      {visible ? (
        <CurvedLoop {...props} />
      ) : (
        <div className="w-full py-8" style={{ aspectRatio: '100 / 12' }} aria-hidden="true" />
      )}
    </div>
  )
}
