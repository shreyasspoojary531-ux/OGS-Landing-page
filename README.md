# OGS Softwares Corporate Website

Next.js (App Router, TypeScript strict, Tailwind CSS) with file-based content managed by Keystatic (`/keystatic`). There is no database.

## Prerequisites (Ubuntu)

### 1. Node.js LTS

Install Node.js 20.9+ (Node 22 LTS or 24 LTS recommended) via `nvm`:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# Restart your shell, then:
nvm install 22
nvm use 22
node -v
```

### 2. pnpm

```bash
npm install -g pnpm
pnpm -v
```

## Local Setup

1. Install dependencies:

```bash
pnpm install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

In development, Keystatic runs in `local` mode (`NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=local`) and reads/writes directly to `content/` on disk. No database or GitHub App is needed locally.

3. Seed initial CMS files (idempotent):

```bash
pnpm seed
```

This creates only:
- The four verticals (`gaming` with `hasRoadmap: true`, `software`, `ai`, `enterprise`)
- The gaming platform list with `status` left `unconfirmed` for owner confirmation
- Empty Site Settings with `annualProjectTarget: 50`

4. Validate content files:

```bash
pnpm validate:content
```

5. Start the development server:

```bash
pnpm dev
```

## Admin Interface (`/keystatic`)

### Local Development Mode

1. Start `pnpm dev`.
2. Open [http://localhost:3000/keystatic](http://localhost:3000/keystatic).
3. You can create, edit, and save verticals, projects, platforms, people, news, jobs, pages, and singletons directly into `content/`.

### Production GitHub Mode (First Admin / Editor Access)

In production, Keystatic uses GitHub mode (`NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=github`). There are no separate CMS user accounts or public sign-ups; anyone with write access to the GitHub repository can authenticate through the GitHub App and commit edits directly to the repository:

1. Ensure the repository is pushed to GitHub with write access restricted to the owner and trusted editors.
2. Temporarily point `NEXT_PUBLIC_KEYSTATIC_STORAGE_KIND=github` and `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=owner/repo` in `.env`, run `pnpm dev`, and visit `/keystatic`.
3. Follow Keystatic's GitHub App creation prompt (limiting the GitHub App to this single repository) to generate `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, and `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
4. Add those environment variables to your production host. Each edit in `/keystatic` creates a commit and triggers a site rebuild.

## Verify Data Flow (Development Only)

- Open [http://localhost:3000/_debug](http://localhost:3000/_debug) in development to inspect verticals, platforms, site settings, and projects read through Keystatic's reader API.
- `/_debug` returns `404` when `NODE_ENV=production`.

## Useful Scripts

- `pnpm dev` — Start development server
- `pnpm seed` — Populate initial verticals, platforms, and site settings
- `pnpm validate:content` — Run content integrity checks (`scripts/validate-content.ts`)
- `pnpm typecheck` — Run TypeScript strict typecheck
- `pnpm lint` — Run ESLint
- `pnpm build` — Run `pnpm validate:content` followed by `next build`
- `pnpm start` — Start production server
