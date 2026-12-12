import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { validateEnv } from '@/lib/env'
import { getContentReader } from '@/lib/reader'

const MAX_BODY_BYTES = 32_768

function stripControlChars(value: string, preserveNewlines = false): string {
  return preserveNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
}

const enquirySchema = z.object({
  type: z.enum([
    'general',
    'gaming',
    'software',
    'collaboration',
    'careers',
    'other',
  ]),
  name: z
    .string()
    .transform((v) => stripControlChars(v))
    .pipe(z.string().min(2, 'Enter your full name (at least 2 characters).').max(120)),
  organisation: z
    .string()
    .optional()
    .default('')
    .transform((v) => stripControlChars(v))
    .pipe(z.string().max(160)),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  phone: z
    .string()
    .optional()
    .default('')
    .transform((v) => stripControlChars(v))
    .pipe(z.string().max(40)),
  message: z
    .string()
    .transform((v) => stripControlChars(v, true).trim())
    .pipe(
      z
        .string()
        .min(10, 'Provide a brief message (at least 10 characters).')
        .max(5000),
    ),
  consent: z.literal(true, {
    message: 'Confirm consent to submit your enquiry.',
  }),
  companyWebsite: z.string().optional().default(''),
  turnstileToken: z.string().optional().default(''),
})

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const rateBucket = new Map<string, number[]>()

function pruneRateBucket(now: number): void {
  if (rateBucket.size < 500) return
  for (const [key, timestamps] of rateBucket.entries()) {
    const fresh = timestamps.filter((ts) => now - ts < WINDOW_MS)
    if (fresh.length === 0) {
      rateBucket.delete(key)
    } else {
      rateBucket.set(key, fresh)
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  pruneRateBucket(now)
  const recent = (rateBucket.get(ip) || []).filter((ts) => now - ts < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    rateBucket.set(ip, recent)
    return true
  }
  recent.push(now)
  rateBucket.set(ip, recent)
  return false
}

function isSameOriginRequest(req: NextRequest, siteUrl: string): boolean {
  const secFetchSite = req.headers.get('sec-fetch-site')
  if (secFetchSite === 'cross-site') {
    return false
  }

  const originHeader = req.headers.get('origin')
  const refererHeader = req.headers.get('referer')
  const sourceHeader = originHeader || refererHeader

  if (!sourceHeader) {
    // Require Origin/Referer on browser-initiated requests in production
    return process.env.NODE_ENV !== 'production'
  }

  try {
    const sourceOrigin = new URL(sourceHeader).origin
    const requestHost = req.headers.get('x-forwarded-host') || req.headers.get('host')
    const configuredOrigin = new URL(siteUrl).origin

    if (sourceOrigin === configuredOrigin) return true
    if (requestHost) {
      const sourceHost = new URL(sourceHeader).host
      if (sourceHost === requestHost) return true
    }
    return false
  } catch {
    return false
  }
}

function jsonNoStore(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  })
}

async function verifyTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  if (!token) return false
  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  })
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return false
    const data = (await res.json()) as { success?: boolean }
    return Boolean(data.success)
  } catch {
    return false
  }
}

export async function POST(req: NextRequest) {
  const env = validateEnv()

  if (!isSameOriginRequest(req, env.NEXT_PUBLIC_SITE_URL)) {
    return jsonNoStore(
      { ok: false, message: 'Forbidden cross-origin request.' },
      403,
    )
  }

  const contentType = req.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonNoStore(
      { ok: false, message: 'Content-Type must be application/json.' },
      415,
    )
  }

  const contentLength = Number(req.headers.get('content-length') || '0')
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonNoStore(
      { ok: false, message: 'Enquiry payload is too large.' },
      413,
    )
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'

  if (isRateLimited(ip)) {
    return jsonNoStore(
      {
        ok: false,
        message: 'Too many enquiries submitted recently. Wait 10 minutes and try again.',
      },
      429,
    )
  }

  let rawText: string
  let rawBody: unknown
  try {
    rawText = await req.text()
    if (rawText.length > MAX_BODY_BYTES) {
      return jsonNoStore(
        { ok: false, message: 'Enquiry payload is too large.' },
        413,
      )
    }
    rawBody = JSON.parse(rawText)
  } catch {
    return jsonNoStore(
      { ok: false, message: 'Invalid JSON request body.' },
      400,
    )
  }

  const parsed = enquirySchema.safeParse(rawBody)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || 'form')
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message
      }
    }
    return jsonNoStore(
      {
        ok: false,
        message: 'Check the highlighted fields and try again.',
        fieldErrors,
      },
      400,
    )
  }

  const data = parsed.data

  // Honeypot triggered: accept silently without sending email
  if (data.companyWebsite.trim().length > 0) {
    return jsonNoStore({
      ok: true,
      message: 'Your enquiry has been received.',
    })
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const valid = await verifyTurnstile(data.turnstileToken, env.TURNSTILE_SECRET_KEY, ip)
    if (!valid) {
      return jsonNoStore(
        {
          ok: false,
          message: 'Verification check failed. Reload the page and complete the check.',
        },
        400,
      )
    }
  }

  const reader = getContentReader()
  const siteSettings = await reader.singletons.siteSettings.read()
  const recipient = siteSettings?.businessEmail?.trim()

  if (!recipient) {
    return jsonNoStore(
      {
        ok: false,
        message:
          'Business enquiry email is not configured yet in Site Settings. Contact an administrator.',
      },
      503,
    )
  }

  if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM_EMAIL) {
    return jsonNoStore(
      {
        ok: false,
        message:
          'Email delivery is not configured on this server (missing RESEND_API_KEY or ENQUIRY_FROM_EMAIL).',
      },
      503,
    )
  }

  const emailText = [
    `Enquiry type: ${data.type}`,
    `Name: ${data.name}`,
    data.organisation ? `Organisation: ${data.organisation}` : null,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    '',
    'Message:',
    data.message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n')

  let resendResponse: Response
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.ENQUIRY_FROM_EMAIL,
        to: [recipient],
        reply_to: data.email,
        subject: `[OGS Softwares] ${data.type} enquiry from ${data.name}`,
        text: emailText,
      }),
      signal: AbortSignal.timeout(8000),
    })
  } catch {
    return jsonNoStore(
      {
        ok: false,
        message: 'Email service did not respond in time. Try again shortly.',
      },
      504,
    )
  }

  if (!resendResponse.ok) {
    return jsonNoStore(
      {
        ok: false,
        message: 'Email provider rejected the enquiry. Try again later.',
      },
      502,
    )
  }

  // Enquiries are emailed only and never persisted
  return jsonNoStore({
    ok: true,
    message: 'Your enquiry has been sent to OGS Softwares.',
  })
}
