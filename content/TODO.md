# Content and Configuration TODO

Items listed here are missing owner-supplied content or decisions. Nothing is invented in the codebase; each missing item belongs to a CMS field, singleton, or infrastructure choice.

## Infrastructure & Integrations (Owner Decision Needed)

- [ ] **Production hosting** (`AGENTS.md` Section 3): Confirm hosting provider (must rebuild automatically on every commit to `main`; verify commercial terms).
- [ ] **Keystatic GitHub App** (`AGENTS.md` Section 3 & 5): Create and link the GitHub App limited to this repository and set `NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=github`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`, `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, and `KEYSTATIC_SECRET` in production.
- [ ] **Transactional email & Turnstile** (`AGENTS.md` Section 3): Supply Resend (or equivalent) API key and Cloudflare Turnstile site/secret keys when building enquiry forms (email-only, nothing stored).

## Site Settings Singleton (`content/settings/site-settings.yaml`)

- [ ] **Legal company name** (`siteSettings.legalCompanyName`) — Footer, Legal pages, JSON-LD Organization
- [ ] **Registered address** (`siteSettings.registeredAddress`) — Footer, Contact page, Legal pages
- [ ] **Business email** (`siteSettings.businessEmail`) — Footer, Contact page, Partnerships page, enquiry recipient
- [ ] **Phone** (`siteSettings.phone`) — Footer, Contact page
- [ ] **Registration numbers** (`siteSettings.registrationNumbers`) — Footer, Legal pages
- [ ] **Social links** (`siteSettings.socialLinks`) — Footer, JSON-LD `sameAs`
- [ ] **Annual target year** (`siteSettings.annualTargetYear`) — Gaming roadmap (`50` target is set; confirm target calendar/fiscal year)
- [ ] **Default SEO title, description, and OG image** (`siteSettings.defaultSeo`) — Site-wide fallback metadata

## Platforms (`content/platforms/`)

- [ ] **Confirm platform statuses** (`platforms.status` — `active`, `in-preparation`, or `planned`) for:
  - [ ] YouTube Playables (`gaming`)
  - [ ] Google Play (`gaming`)
  - [ ] Apple App Store (`gaming`)
  - [ ] PC (`gaming`)
  - [ ] Steam (`gaming`)
  - [ ] Microsoft (`gaming`)
- [ ] **Software platforms** (`platforms` with `group: software`): Confirm if specific software platforms should be listed.

## Copy Deck (`content/copy.md`) and Pages (`content/pages/`)

- [ ] **Homepage** — Hero copy, company introduction, vision/mission/objectives, partnerships & contact summary
- [ ] **About page** (`/about`) — Company overview, vision, mission, objectives
- [ ] **Verticals** (`/verticals`, `/verticals/[slug]`) — Approved summaries, hero images, and page blocks for Gaming, Software, AI, Enterprise
- [ ] **Leadership** (`/leadership`, `content/people/`) — Names, designations, groups, bios, photos, and links
- [ ] **Projects** (`/projects`, `content/projects/`) — Real project entries (`OG-001`+ and non-gaming codes), milestones, screenshots, and store/website links
- [ ] **News** (`/news`, `content/news/`) — Company announcements, if any
- [ ] **Careers** (`/careers`, `content/jobs/`) — Open roles and application method, if hiring
- [ ] **Legal pages** (`/legal/[slug]`, `content/pages/` with `type: legal`) — Privacy Policy and Terms & Conditions supplied by owner or legal counsel

## Brand Assets

- [ ] **Official logo files** (`/public/brand/`): Owner-supplied brand mark/logo files needed before Phase 2 design plan.
