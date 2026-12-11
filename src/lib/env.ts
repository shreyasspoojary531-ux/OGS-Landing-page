import { z } from 'zod'

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    NEXT_PUBLIC_SITE_URL: z
      .string()
      .url('NEXT_PUBLIC_SITE_URL must be a valid URL')
      .default('http://localhost:3000'),
    NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND: z.enum(['local', 'github']).default('local'),
    NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO: z.string().optional(),
    NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG: z.string().optional(),
    KEYSTATIC_GITHUB_CLIENT_ID: z.string().optional(),
    KEYSTATIC_GITHUB_CLIENT_SECRET: z.string().optional(),
    KEYSTATIC_SECRET: z.string().optional(),
    RESEND_API_KEY: z.string().optional(),
    ENQUIRY_FROM_EMAIL: z.string().optional(),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
    TURNSTILE_SECRET_KEY: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND === 'github') {
      if (
        !data.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO ||
        !/^[^/\s]+\/[^/\s]+$/.test(data.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO'],
          message:
            'NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO (owner/repo) is required when storage kind is "github"',
        })
      }

      if (!data.KEYSTATIC_GITHUB_CLIENT_ID) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['KEYSTATIC_GITHUB_CLIENT_ID'],
          message:
            'KEYSTATIC_GITHUB_CLIENT_ID is required when storage kind is "github"',
        })
      }

      if (!data.KEYSTATIC_GITHUB_CLIENT_SECRET) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['KEYSTATIC_GITHUB_CLIENT_SECRET'],
          message:
            'KEYSTATIC_GITHUB_CLIENT_SECRET is required when storage kind is "github"',
        })
      }

      if (!data.KEYSTATIC_SECRET || data.KEYSTATIC_SECRET.length < 16) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['KEYSTATIC_SECRET'],
          message:
            'KEYSTATIC_SECRET (>= 16 chars) is required when storage kind is "github"',
        })
      }
    }
  })

export type Env = z.infer<typeof envSchema>

let cachedEnv: Env | null = null

export function validateEnv(): Env {
  if (cachedEnv) return cachedEnv

  const parsed = envSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND: process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND,
    NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO,
    NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG,
    KEYSTATIC_GITHUB_CLIENT_ID: process.env.KEYSTATIC_GITHUB_CLIENT_ID,
    KEYSTATIC_GITHUB_CLIENT_SECRET: process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
    KEYSTATIC_SECRET: process.env.KEYSTATIC_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    ENQUIRY_FROM_EMAIL: process.env.ENQUIRY_FROM_EMAIL,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  })

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n')
    throw new Error(`Invalid environment configuration:\n${details}`)
  }

  cachedEnv = parsed.data
  return cachedEnv
}
