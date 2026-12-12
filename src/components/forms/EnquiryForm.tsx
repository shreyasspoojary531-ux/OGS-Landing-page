'use client'

import Link from 'next/link'
import Script from 'next/script'
import React, { useRef, useState } from 'react'

import {
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/ui/FormFields'

export type EnquiryType =
  | 'general'
  | 'gaming'
  | 'software'
  | 'collaboration'
  | 'careers'
  | 'other'

type EnquiryFormProps = {
  defaultType?: EnquiryType
  turnstileSiteKey?: string
}

type FieldErrors = Partial<
  Record<'type' | 'name' | 'organisation' | 'email' | 'phone' | 'message' | 'consent' | 'form', string>
>

export function EnquiryForm({
  defaultType = 'general',
  turnstileSiteKey,
}: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitting, setSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errors, setErrors] = useState<FieldErrors>({})

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSuccessMessage(null)
    setErrors({})

    const formData = new FormData(e.currentTarget)
    const payload = {
      type: String(formData.get('type') || defaultType),
      name: String(formData.get('name') || '').trim(),
      organisation: String(formData.get('organisation') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      consent: formData.get('consent') === 'on',
      companyWebsite: String(formData.get('companyWebsite') || ''),
      turnstileToken: String(formData.get('cf-turnstile-response') || ''),
    }

    const clientErrors: FieldErrors = {}
    if (payload.name.length < 2) {
      clientErrors.name = 'Enter your full name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      clientErrors.email = 'Enter a valid email address.'
    }
    if (payload.message.length < 10) {
      clientErrors.message = 'Provide a brief message (at least 10 characters).'
    }
    if (!payload.consent) {
      clientErrors.consent = 'Confirm consent to submit your enquiry.'
    }

    if (Object.keys(clientErrors).length > 0) {
      setErrors({
        ...clientErrors,
        form: 'Check the highlighted fields and try again.',
      })
      return
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      window.dispatchEvent(new CustomEvent('ogs:network-error'))
      setErrors({
        form: 'You appear to be offline. Reconnect to the internet and try again.',
      })
      return
    }

    setSubmitting(true)
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000)

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      let data: {
        ok?: boolean
        message?: string
        fieldErrors?: FieldErrors
      } = {}

      try {
        data = (await response.json()) as typeof data
      } catch {
        data = {}
      }

      if (!response.ok || !data.ok) {
        setErrors({
          ...(data.fieldErrors || {}),
          form: data.message || 'Unable to send enquiry. Check the highlighted fields and try again.',
        })
        return
      }

      setSuccessMessage(
        data.message || 'Your enquiry has been sent to OGS Softwares.',
      )
      formRef.current?.reset()
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrors({
          form: 'The request timed out before completing. Check your connection and try again.',
        })
      } else {
        window.dispatchEvent(new CustomEvent('ogs:network-error'))
        setErrors({
          form: 'Network error while sending your enquiry. Check your connection and try again.',
        })
      }
    } finally {
      window.clearTimeout(timeoutId)
      setSubmitting(false)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="max-w-xl space-y-5"
    >
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
      )}

      {/* Honeypot field hidden from assistive tech and sighted users */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="enquiry-company-website">Company website</label>
        <input
          id="enquiry-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <TextField
        id="enquiry-name"
        name="name"
        label="Full name"
        required
        autoComplete="name"
        error={errors.name}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="enquiry-email"
          name="email"
          type="email"
          label="Email address"
          required
          autoComplete="email"
          error={errors.email}
        />

        <TextField
          id="enquiry-phone"
          name="phone"
          type="tel"
          label="Phone number"
          autoComplete="tel"
          error={errors.phone}
        />
      </div>

      <TextField
        id="enquiry-organisation"
        name="organisation"
        label="Company or organisation"
        autoComplete="organization"
        error={errors.organisation}
      />

      <SelectField
        id="enquiry-type"
        name="type"
        label="Enquiry type"
        required
        defaultValue={defaultType}
        error={errors.type}
        options={[
          { label: 'General enquiry', value: 'general' },
          { label: 'Gaming and game development', value: 'gaming' },
          { label: 'Application or software requirement', value: 'software' },
          { label: 'Business or technology collaboration', value: 'collaboration' },
          { label: 'Careers or talent', value: 'careers' },
          { label: 'Other', value: 'other' },
        ]}
      />

      <TextAreaField
        id="enquiry-message"
        name="message"
        label="Message"
        required
        rows={5}
        error={errors.message}
      />

      <p className="text-xs text-[var(--color-ink-muted)]">
        Please avoid submitting passwords, payment card details or other sensitive personal
        information through this form.
      </p>

      <div className="space-y-1">
        <label
          htmlFor="enquiry-consent"
          className="flex items-start gap-2.5 text-sm text-[var(--color-ink)]"
        >
          <input
            id="enquiry-consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'enquiry-consent-error' : undefined}
            className="mt-1 h-4 w-4 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] accent-[var(--color-accent)]"
          />
          <span>
            I agree to OGS Softwares using these details to respond to my enquiry in line with the{' '}
            <Link
              href="/legal/privacy-policy"
              className="text-[var(--color-accent)] underline underline-offset-4"
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="enquiry-consent-error" role="alert" className="text-xs text-[#b91c1c]">
            {errors.consent}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" />
      )}

      {errors.form && (
        <div
          role="alert"
          className="rounded-[6px] border border-[#fca5a5] bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]"
        >
          {errors.form}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-ink)]"
        >
          {successMessage}
        </div>
      )}

      <div>
        <button type="submit" className="ogs-btn-dark" disabled={submitting}>
          <span>{submitting ? 'Sending Enquiry' : 'Send Enquiry'}</span>
          <svg className="ogs-btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.2 8H12.4M8.8 4.4L12.4 8L8.8 11.6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </form>
  )
}
