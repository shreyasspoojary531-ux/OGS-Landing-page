import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const BLOCKED_PATH_PATTERNS = [
  /^\/\.git(?:\/|$)/i,
  /^\/\.env(?:\.|$)/i,
  /^\/\.npmrc$/i,
  /^\/\.htaccess$/i,
  /^\/\.htpasswd$/i,
  /^\/\.ds_store$/i,
  /^\/(?:_debug|_kit|seed|staging|backup)(?:\/|$)/i,
  /\.(?:bak|old|orig|save|sql|sqlite|db|tar|gz|zip|log|pem|key)$/i,
]

function isLocalHost(hostHeader: string | null): boolean {
  if (!hostHeader) return false
  const hostname = hostHeader.split(':')[0]?.toLowerCase() ?? ''
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1'
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow RFC 9116 security.txt explicitly while blocking hidden dotfiles/backups
  if (pathname !== '/.well-known/security.txt') {
    if (
      (pathname.startsWith('/.') && !pathname.startsWith('/.well-known/')) ||
      BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(pathname))
    ) {
      return new NextResponse('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'no-store',
        },
      })
    }
  }

  // Force HTTPS in production behind a reverse proxy (skip loopback hosts)
  const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (
    process.env.NODE_ENV === 'production' &&
    forwardedProto === 'http' &&
    !isLocalHost(host)
  ) {
    const httpsUrl = request.nextUrl.clone()
    httpsUrl.protocol = 'https:'
    if (host) httpsUrl.host = host
    return NextResponse.redirect(httpsUrl, 308)
  }

  const response = NextResponse.next()
  response.headers.delete('x-powered-by')
  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|_next/hmr|_next/webpack-hmr|favicon.ico).*)',
  ],
}
