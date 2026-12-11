'use client'

import React, { useState } from 'react'

import { Button } from '@/components/ui/Button'
import { SiteLink } from '@/components/ui/SiteLink'

function toEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl)
    const host = parsed.hostname.replace(/^www\./, '')
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = parsed.searchParams.get('v')
      if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
      const parts = parsed.pathname.split('/').filter(Boolean)
      if (parts[0] === 'embed' && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[1]}?autoplay=1`
      }
      if (parts[0] === 'shorts' && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[1]}?autoplay=1`
      }
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0]
      if (id) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
    }
    return null
  } catch {
    return null
  }
}

export function VideoOnClick({ url, title }: { url: string; title: string }) {
  const [loaded, setLoaded] = useState(false)
  const embedUrl = toEmbedUrl(url)

  if (!loaded) {
    return (
      <div className="flex flex-col justify-between gap-4 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[var(--color-ink)]">Gameplay or trailer video</p>
          <p className="text-xs text-[var(--color-ink-muted)]">
            External video loads only when requested.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {embedUrl ? (
            <Button type="button" variant="secondary" onClick={() => setLoaded(true)}>
              Load video player
            </Button>
          ) : (
            <SiteLink href={url} external>
              Watch video
            </SiteLink>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="aspect-video overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-black">
      <iframe
        src={embedUrl || url}
        title={`${title} video`}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
