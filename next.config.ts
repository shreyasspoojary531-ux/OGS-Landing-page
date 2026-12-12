import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import yaml from 'js-yaml'
import type { NextConfig } from 'next'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

type RedirectEntry = {
  from?: string
  to?: string
  type?: '301' | '302'
  active?: boolean
}

function loadCmsRedirects() {
  const filePath = path.join(dirname, 'content', 'settings', 'redirects.yaml')
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const parsed = yaml.load(raw) as { items?: RedirectEntry[] } | null
    const items = Array.isArray(parsed?.items) ? parsed.items : []
    return items
      .filter(
        (item): item is Required<Pick<RedirectEntry, 'from' | 'to'>> & RedirectEntry =>
          Boolean(item?.active && item.from && item.to && item.from.startsWith('/')),
      )
      .map((item) => ({
        source: item.from,
        destination: item.to,
        permanent: item.type !== '302',
      }))
  } catch {
    return []
  }
}

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' https://d8j0ntlcm91z4.cloudfront.net",
  "frame-src 'self' https://www.youtube-nocookie.com https://challenges.cloudflare.com",
  "connect-src 'self' https://api.github.com https://github.com https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: cspDirectives },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  { key: 'X-Frame-Options', value: 'DENY' },
]

const nextConfig: NextConfig = {
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    inlineCss: true,
    optimizePackageImports: ['gsap', 'lenis'],
    globalNotFound: true,
    authInterrupts: true,
  },
  turbopack: {
    root: path.resolve(dirname),
  },
  async redirects() {
    return loadCmsRedirects()
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },
}

export default nextConfig
