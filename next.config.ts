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

const isDev = process.env.NODE_ENV !== 'production'
const isHttpsSite = (process.env.NEXT_PUBLIC_SITE_URL || '').startsWith('https://')

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  "object-src 'none'",
  "frame-src 'self' https://www.youtube-nocookie.com https://challenges.cloudflare.com",
  "connect-src 'self' https://api.github.com https://github.com https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isHttpsSite && !isDev ? ['upgrade-insecure-requests'] : []),
].join('; ')

const keystaticCspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "object-src 'none'",
  "connect-src 'self' https://api.github.com https://github.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isHttpsSite && !isDev ? ['upgrade-insecure-requests'] : []),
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
    value:
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()',
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
]

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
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
        source: '/keystatic/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: keystaticCspDirectives },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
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
