# Deployment Guide — OGS Softwares

## Architecture Overview

- **Framework:** Next.js App Router (TypeScript strict, Tailwind CSS)
- **CMS:** Keystatic (`/keystatic`) — zero database. Content lives in the Git repository under `content/` (YAML and Markdoc) and `public/images/`.
- **Production Editing:** Keystatic runs in GitHub mode (`NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=github`). Every edit saved by an authorized editor commits directly to GitHub and triggers a host rebuild.
- **Enquiries:** Validated server-side (`/api/enquiry`) with Zod, honeypot, rate limiting, and Cloudflare Turnstile, then sent via Resend to `siteSettings.businessEmail`. Nothing is stored on disk or in a database.

## Environment Variables

Set these on your hosting platform (never commit `.env` or secrets):

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public URL without trailing slash (e.g. `https://ogssoftwares.com`) |
| `NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND` | Yes | `github` in production, `local` in development |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` | Yes (`github` mode) | `owner/repo` of this repository |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Yes (`github` mode) | Slug of your Keystatic GitHub App |
| `KEYSTATIC_GITHUB_CLIENT_ID` | Yes (`github` mode) | GitHub App OAuth client ID |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | Yes (`github` mode) | GitHub App OAuth client secret |
| `KEYSTATIC_SECRET` | Yes (`github` mode) | Random secret >= 16 characters for session signing |
| `RESEND_API_KEY` | Yes (for enquiries) | Resend API key for transactional email delivery |
| `ENQUIRY_FROM_EMAIL` | Yes (for enquiries) | Verified sender email address in Resend |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Recommended | Cloudflare Turnstile public site key |
| `TURNSTILE_SECRET_KEY` | Recommended | Cloudflare Turnstile secret key |

## First-Run Production Steps

1. Confirm hosting provider (must support Node.js for `/keystatic` and `/api/*`, and auto-rebuild on every push to `main`; verify commercial license terms before choosing a tier).
2. Create a Keystatic GitHub App scoped strictly to this single repository and populate the `KEYSTATIC_*` env vars.
3. Restrict GitHub repository write access to the owner and trusted editors only.
4. Set `siteSettings.businessEmail` and legal details inside `/keystatic` -> **Site Settings**.
5. Confirm platform statuses inside `/keystatic` -> **Platforms**.
6. Run `NODE_ENV=production pnpm validate:content` in CI before `pnpm build` so fixture entries, broken references, missing alt text, and oversized images (> 1 MB) fail the build automatically.

## Hero Performance Notes

- The Section 10 hero starts immediately with `#000000` background so there is no white flash.
- Video uses `preload="metadata"`, `playsInline`, `muted`, `loop`, and is skipped when `prefers-reduced-motion: reduce` is active.
- Sub-pages load zero hero CSS or video assets.

## Backup Notes

Because all CMS records, pages, and media live in Git (`content/` and `public/images/`), every content edit is versioned in Git history automatically. Mirror or back up the GitHub repository alongside your hosting configuration.
