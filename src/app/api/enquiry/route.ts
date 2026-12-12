import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { validateEnv } from '@/lib/env'
import { getContentReader } from '@/lib/reader'

const enquirySchema = z.object({
  type: z.enum([
    'general',
    'gaming',
    'software',
    'collaboration',
    'careers',
    'other',
  ]),
  name: z.string().trim().min(2, 'Enter your full name (at least 2 characters).').max(120),
  organisation: z.string().trim().max(160).optional().default(''),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z.string().trim().max(40).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Provide a brief message (at least 10 characters).')
    .max(5000),
  consent: z.literal(true, {
    message: 'Confirm consent to submit your enquiry.',
  }),
  companyWebsite: z.string().optional().default(''),
  turnstileToken: z.string().optional().default(''),
})

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const rateBucket = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (rateBucket.get(ip) || []).filter((ts) => now - ts < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    rateBucket.set(ip, recent)
    return true
  }
  recent.push(now)
  rateBucket.set(ip, recent)
  return false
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
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Too many enquiries submitted recently. Wait 10 minutes and try again.',
      },
      { status: 429 },
    )
  }

  let rawBody: unknown
  try {
    rawBody = await req.json()
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request body.' },
      { status: 400 },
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
    return NextResponse.json(
      {
        ok: false,
        message: 'Check the highlighted fields and try again.',
        fieldErrors,
      },
      { status: 400 },
    )
  }

  const data = parsed.data

  // Honeypot triggered: accept silently without sending email
  if (data.companyWebsite.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: 'Your enquiry has been received.',
    })
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const valid = await verifyTurnstile(data.turnstileToken, env.TURNSTILE_SECRET_KEY, ip)
    if (!valid) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Verification check failed. Reload the page and complete the check.',
        },
        { status: 400 },
      )
    }
  }

  const reader = getContentReader()
  const siteSettings = await reader.singletons.siteSettings.read()
  const recipient = siteSettings?.businessEmail?.trim()

  if (!recipient) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Business enquiry email is not configured yet in Site Settings. Contact an administrator.',
      },
      { status: 503 },
    )
  }

  if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM_EMAIL) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Email delivery is not configured on this server (missing RESEND_API_KEY or ENQUIRY_FROM_EMAIL).',
      },
      { status: 503 },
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
    return NextResponse.json(
      {
        ok: false,
        message: 'Email service did not respond in time. Try again shortly.',
      },
      { status: 504 },
    )
  }

  if (!resendResponse.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Email provider rejected the enquiry. Try again later.',
      },
      { status: 502 },
    )
  }

  // Enquiries are emailed only and never persisted
  return NextResponse.json({
    ok: true,
    message: 'Your enquiry has been sent to OGS Softwares.',
  })
}
