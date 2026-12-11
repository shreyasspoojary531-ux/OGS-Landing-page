# OGS Softwares corporate website

Read this whole file before every task. It overrides your defaults. If a task conflicts with it, stop and ask.
## Most Important : make more github commits and strictly use gravitas skill everytime it compulsary

## 1. What this site is

OGS Softwares is building toward a diversified technology company. The site serves partners, enterprise and government buyers, platform reviewers, recruits and press. It is not a game-studio landing page and not a startup template.

Verticals today:

1. Gaming and game development (current operational priority)
2. Software and application development
3. AI and technology
4. Enterprise, B2B and government projects

More verticals will be added later. Adding one must never need a code change or a redesign: it is a CMS entry, and the navigation, homepage overview, vertical page, sitemap and footer pick it up.

### The only facts you may use as content

- Company name: OGS Softwares.
- Gaming: YouTube Playables games; Android games published on Google Play; later iOS and the Apple App Store; PC games; later Steam, Microsoft and other platforms.
- Annual target: 50 gaming projects, coded OG-001 to OG-050.
- Software and applications: B2B SaaS, business management software, logistics and supply chain applications, enterprise software, custom application development, business automation and productivity systems.
- AI and technology: AI application development, AI-powered software solutions, AI integration and automation, digital ecosystem development, emerging technologies and software infrastructure.
- Enterprise, B2B and government: custom software for external clients, corporate and institutional projects, B2B partnerships, government technology projects, project enquiries.

Nothing else is known. Do not state that a product, store listing, client or platform exists unless it is in CMS data.

## 2. Content integrity (the main anti-slop rule)

Never invent: names, titles, bios, photos, client names or logos, testimonials, statistics, founding year, office addresses, awards, certifications, registration numbers, social URLs, project names or project details.

- Missing content goes into `content/TODO.md` as a line item with the field and page it belongs to.
- In production, a section or field with no data does not render. No placeholder cards, no "Coming soon" filler, no fake counts.
- In development only, show a visible `MISSING:` marker so the owner can see what is needed.
- No lorem ipsum anywhere. No stock photos. No AI-generated people or illustrations.
- Dev fixtures are allowed for testing layouts. They are named "Fixture ...", flagged `isFixture: true`, and excluded from production builds, the sitemap and search.
- Numbers on the site (project counts, progress) are computed from CMS data, never typed into components.

## 3. Stack

- Next.js App Router, TypeScript (strict), Tailwind CSS with design tokens as CSS variables.
- There is no database in this project. Do not add one. Content is stored in the repository as files: YAML or JSON for records, Markdoc or MDX for long text.
- Keystatic is the admin interface, at `/keystatic`. In development it edits the files directly (local mode). In production it uses GitHub mode: each edit is a commit to the repo and the host rebuilds the site. Before scaffolding, read Keystatic's current docs for the Next.js integration and GitHub mode, and use compatible versions. Do not guess versions.
- Content is read at build time through Keystatic's reader API and rendered statically. A content edit goes live when the rebuild finishes.
- Images live in the repo (Keystatic image fields), are size-limited, and are served through `next/image`. Videos are never stored in the repo: link YouTube or similar by URL and load the player only on click. Fonts through `next/font`.
- Enquiry forms send email only (Resend or equivalent) and store nothing. Spam protection: Cloudflare Turnstile plus a honeypot field.
- pnpm. Env vars validated with Zod at startup. `.env.example` kept current. No secrets in the repo or the client bundle.
- Every dependency needs a reason. No component library whose default look shows through. If shadcn/ui or Radix primitives are used, restyle them fully.
- Hosting: ask the owner. The host must rebuild automatically on every commit to the main branch. Check the host's terms for commercial use before recommending a free tier.

## 4. Information architecture

```
/                               Homepage
/about                          Company, vision, mission, objectives
/leadership                     Founder/CEO, co-founders, directors, executives
/verticals                      Overview of all verticals
/verticals/[slug]               One page per vertical (gaming, software, ai, enterprise ...)
/verticals/[slug]/roadmap       Only for verticals with roadmap enabled (gaming: OG-001 to OG-050)
/projects                       Portfolio, filter by vertical, status, platform
/projects/[slug]                One page per project
/partnerships                   Business partnerships and enquiry form
/careers, /careers/[slug]
/news, /news/[slug]
/contact
/legal/[slug]                   Privacy policy, terms and conditions, others from CMS
/sitemap.xml, /robots.txt, 404, error
```

Header navigation is generated from the navigation singleton. Verticals appear automatically. Homepage order: hero, introduction, vision/mission/objectives, verticals, featured projects, partnerships and contact, latest news (only if there is any).

## 5. Content model (files, no database)

Everything lives under `content/` and is defined with typed fields in `keystatic.config.ts`. Slugs are file names.

Collections:

- **verticals**: name, summary, status (priority / active / planned), order, hero image, page blocks, `hasRoadmap` flag.
- **projects**: `code` (unique, pattern `OG-###`, or another prefix for non-game projects), title, vertical, category, type (own product / client project), platforms, status (planned / in development / in testing / live / on hold), milestones (label, date, done) from which progress is derived, short and long description, screenshots, gameplay video or trailer URL, external links (Google Play, YouTube Playables, App Store, Steam, website), release date, featured, `isFixture`.
- **platforms**: name, group (gaming / software), status (active / in preparation / planned), order. Used on the gaming page as an honest pipeline.
- **categories**: editable list for project categories.
- **people**: name, designation, group (founder and CEO / co-founder / director / executive), photo, bio, LinkedIn and other links, order.
- **news**: title, date, category, cover, body, featured.
- **jobs**: title, department, type, location, description, apply method, open/closed.
- **pages**: type (standard / legal), SEO fields, layout blocks. Used for About, legal pages and any future page.

Singletons: site settings (legal company name, registered address, business email, phone, registration numbers as applicable, social links, annual project target and year, default SEO), navigation, footer, redirects.

Page blocks (only these, each designed properly): rich text, text with media, project list, people list, definition list (editor-entered facts with a label), call to action, timeline, FAQ, partner list (only with permission). Do not build a block that has no real use.

Publishing: projects, news, jobs and pages have `published` and `publishDate`. The build excludes unpublished and future-dated entries. Drafts can also live on a Git branch; the host's preview deployment shows them before merge.

Access: whoever has write access to the GitHub repository can edit through Keystatic. There are no separate roles and no public sign-up. Keep repo access to the owner and trusted editors, and keep the GitHub App limited to this one repository.

Validation: `scripts/validate-content.ts` runs before every build and in CI. It fails on: duplicate project codes, a code that does not match its pattern, broken references (project to vertical, platform or category), images without alt text, images over 1 MB, missing required fields, published entries that reference unpublished ones, and any `isFixture` entry in a production build.

Enquiries are not stored anywhere. Each form submission is validated, then sent as email to the business email from site settings.

## 6. Design direction

Audience: institutions and partners deciding whether OGS is credible, and people checking what OGS has actually shipped. Primary job: show a real company with a clear structure and real output.

Structural idea: OGS is defined by what it ships and indexes its work by code. Project code, status and platform are the recurring information devices across the site. They are data, not decoration: no fake terminal UI, no ticking number animations, no decorative grids of codes.

Process (mandatory, before any page code):

1. Write a design plan in `docs/design-plan.md`: 4 to 6 named hex colors, the typefaces and their roles, a layout concept with ASCII wireframes for homepage and project page, alignment rules, and 4 to 6 principles.
2. Review the plan against the reject list below. Anything that reads like a default for any similar site gets revised. Write down what you changed and why.
3. Stop and wait for the owner's approval before building.

Reject list. Do not use these unless the owner's hero prompt or logo demands it:

- A warm cream background with a high-contrast serif and a terracotta or clay accent.
- A near-black background with one acid-green or vermilion accent.
- A newspaper layout: hairline rules everywhere, zero radius, dense columns.
- The SaaS card kit: identical rounded cards, one radius on everything, the same soft grey shadow, gradient washes.
- Purple, blue-to-pink or any gradient as a brand device. Gradient text. Glow orbs, blurred blobs, glassmorphism stacks, neon.
- Icon-in-a-circle above a heading as a feature pattern. Emoji in the UI.
- A three-column grid of identical cards as the default section layout. At most one card grid per page. Cards exist only where each card is a real record (project, person, news item, job).
- An all-caps tracked eyebrow above every heading. All-caps labels in general.
- One word of a headline in a different color or italic.
- Labels joined with middle dots (A · B · C), "WORD — fragment" labels, an arrow appended to every link or button.
- A monospace face for small labels by default. Numbered markers (01, 02, 03) on content that is not a real sequence. Project codes are real identifiers and are fine.
- Fonts: Inter, Roboto, Arial, Open Sans, Poppins, Montserrat, Space Grotesk, and the default system stack as display type. Also avoid the currently overused editorial serifs unless they win a real comparison.

Typography: one family or two, clearly distinct if two. Pick by rendering three candidate pairings on the real homepage headline and body text, choose one, record the reasons in `docs/design-plan.md`. Self-host through `next/font`. Line length under 75 characters for body text. Proper type scale, weights and spacing used deliberately. Headlines are an active part of the design.

Layout: left-aligned text by default. No two consecutive sections share the same composition. Radius and shadow follow a small scale tied to element size; shadows are for overlays only.

Restraint: spend boldness in one place, the hero. Everything else is quiet, disciplined and fast to read. Before finishing any page, remove one decoration.

Imagery: real screenshots and gameplay captures supplied by the owner. When media is missing, use a designed typographic tile built from the project code, not a grey box with an icon. Icons come from one consistent set and are used for function only (menu, external link, play). A person without a photo renders as a name-first entry.

## 7. Copy

Write in plain, specific, sentence-case language. State what something is or does. CTAs say what happens: "Send enquiry", "View roadmap". Same name for the same action everywhere. Errors say what went wrong and how to fix it.

Banned words and patterns: revolutionize, empower, unlock, seamless, cutting-edge, next-generation, world-class, innovative solutions, transform, elevate, supercharge, game-changing, journey, passionate, leverage (as a verb), "welcome to", rhetorical-question headlines, three-adjective taglines. "Digital ecosystem development" is the owner's service name and may be used only as that name.

Register example (not final copy): "OGS Softwares builds games, business software and AI systems. Gaming comes first this year, with a target of 50 projects, OG-001 to OG-050." Company-level pages lead with the group. Gaming is presented as the current priority, never as the company's identity.

Do not write the About, vision, mission or objectives text yourself. Use the owner-supplied copy deck in `content/copy.md`. If it is missing, add the gap to `content/TODO.md`.

## 8. Motion

Heavy motion is allowed in the hero only. Everywhere else: no fade-and-slide-up on every section, no hover transitions on every card. Motion answers an action (menu open, filter change, form state) in 150 to 250 ms, or draws attention once on a page. `prefers-reduced-motion` is respected everywhere, hero included.

## 9. SEO, performance, security, accessibility

SEO: metadata API on every route with CMS-driven title, description and Open Graph image (generated with `next/og` as a fallback). One `h1` per page and a clean heading order. Canonical URLs. `sitemap.ts` and `robots.ts` built from CMS data, drafts and fixtures excluded. JSON-LD: Organization (with `sameAs` from social links), WebSite, BreadcrumbList, plus the matching type per record (VideoGame or SoftwareApplication for projects, NewsArticle, JobPosting for open jobs). Redirects managed in the CMS.

Performance: server components by default, client components only where needed. Static generation at build time; public pages make no runtime CMS or database calls. Targets on mobile: LCP 2.5 s or better, CLS 0.05 or lower, INP 200 ms or lower. Lighthouse 95 or higher for Performance, Accessibility, Best Practices and SEO on every route except the homepage, where the hero's cost must be documented and minimized (poster image first, video and animation loaded after, lighter variant on small or low-power devices). First-load JS budget of 150 KB gzip per route, hero excepted.

Security: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and frame protection set in headers. Server-side Zod validation on every form. Honeypot and Turnstile on enquiries, plus rate limiting at the host or edge. Sanitized rich text rendering. The Keystatic admin requires GitHub authentication and repo write access. `pnpm audit` clean or each finding explained.

Accessibility: WCAG 2.2 AA. Semantic landmarks, visible focus states, full keyboard use, color contrast checked on the real palette, alt text enforced in the CMS, forms with proper labels and error text.

Legal: the privacy policy, terms and any other legal text come from the owner or a lawyer. Build the pages and the editing structure only. Do not claim legal compliance. Add a cookie banner only if non-essential cookies are used; prefer cookieless analytics so none is needed. Footer company details come from Site settings. Missing registration details go to `content/TODO.md`.

## 10. Hero section (owner-supplied)

<!-- OWNER: paste the motion-site hero prompt below this line. -->

First read AGENTS.md fully (repo root). This task is a FRONTEND-ONLY, ISOLATED side task: a static landing page. The owner explicitly wants the design spec below followed exactly, so for this task only the spec overrides the "Stitch first, then Impeccable" rule in AGENTS.md section 0; do not use Stitch or Impeccable here. Mention this override in the Completion Summary.

Isolation rules (strict):
- Do NOT touch backend/ at all, and do not touch frontend/lib/, frontend/components/, frontend/app/ or any existing file. Do not install dependencies, and do not edit package.json, next.config.* or .env files.
- Create a new git branch named landing from the current branch. Commit only the new files. Do not push or merge.
- Create ONLY these new files: frontend/public/landing/index.html (single file with inline CSS and the small IIFE), plus the font files next to it if you can download them (inter.woff2, instrument-serif-italic.woff2). If the font files cannot be downloaded, use the Google Fonts fallback stated in the spec.
- Overrides to the spec: (1) use the mp4 URL given in the spec as the hero background video (autoplay, muted, loop, playsinline, 100% opacity, no overlay) and add no other video; (2) link "Start for Free" to /chat and "See it in action" to /dashboard.
- Everything else follows the spec below exactly.

After building: open http://localhost:3000/landing/index.html in a real headless browser (start the frontend dev server if needed) and take screenshots at 1440px, 1920px and 390px widths. Check that there are no console errors and that the menu works on the phone width. Then verify that git status --short -- backend/ and git diff --stat for existing frontend files are empty.
End with the Completion Summary from AGENTS.md section 5, including the screenshot results and any part of the spec you could not follow.

Spec to follow:
Recreate this exact single-viewport landing page for **Vesper.ai**. Document title: `Vesper.ai — Operational AI Infrastructure`. `lang="en"`. One HTML file with inline CSS and a small IIFE for the menu + animation fallback. Pure black `#000000`. No extra sections, cards, forms, pricing tables, or footer beyond the three stats. Do **not** add a video, WebGL, Three.js, or Lottie. Do **not** invent a CloudFront URL.

Force black immediately so the page can never flash white:

- First CSS rule: `html, body { background: #000000 !important; color: #ffffff; }`
- Body attribute: `style="background:#000;color:#fff"`
- Then again: `html, body { background: #000000; background: var(--bg, #000000); color: #ffffff; color: var(--text, #ffffff); }`

---

### Fonts (exact)

Self-hosted WOFF2s sitting next to `index.html`:

```css
@font-face {
  font-family: "Inter";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("inter.woff2") format("woff2");
}
@font-face {
  font-family: "Instrument Serif";
  font-style: italic;
  font-weight: 400;
  font-display: swap;
  src: url("instrument-serif-italic.woff2") format("woff2");
}
```

Stacks:

- UI / logo / nav / buttons / badge / lede / stats: `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **Only** the H1 words `AI agents`: `"Instrument Serif", "Times New Roman", Times, serif`

If those files are missing, load this exact Google Fonts CSS (Inter variable roman + Instrument Serif italic only):

```
https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900&family=Instrument+Serif:ital@1&display=swap
```

Body: `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; overflow-x: hidden; position: relative`. `html { scroll-behavior: smooth }`. Universal reset: `box-sizing: border-box; margin: 0; padding: 0`. Links `color: inherit; text-decoration: none`. Buttons `font-family: inherit`.

---

### Image / asset URLs (exact — there are only these)

**1. Herovide obackgorumf 100% opacity no overlay**  
Relative file, same folder as the HTML:

```
https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4
```

**3. Favicon (exact data URI)** — same mark as the logo, white:

```
data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cg transform='rotate(-30 12 12)'%3E%3Ccircle cx='7.3' cy='3.2' r='1.45'/%3E%3Crect x='5.5' y='4.7' width='3.6' height='14.6' rx='1.8'/%3E%3Crect x='14.9' y='4.7' width='3.6' height='14.6' rx='1.8'/%3E%3Ccircle cx='16.7' cy='20.8' r='1.45'/%3E%3C/g%3E%3C/svg%3E
```

No other images. All other icons are inline SVG.

---

### Tokens (default / ~1440px)

```
--bg: #000000
--text: #ffffff
--muted: #9a9a9a
--stat: #d8d8d8
--border: rgba(255, 255, 255, 0.16)
--border-soft: rgba(255, 255, 255, 0.12)

--logo: 15.5px
--logo-mark: 22px
--nav: 14px
--nav-h: 40px
--btn: 13.5px
--btn-h: 40px
--hero-btn-h: 42px
--h1: 48px
--lede: 15.5px
--badge: 12.5px
--stat-size: 13.5px
--header-y: 22px
--header-x: 40px
--stats-x: 72px
--stats-y: 36px
--hero-gap: 85px
--copy-max: 860px
--lede-max: 470px
```

---

### Layer stack (back → front)

1. `html/body` black  
2. `.hero-photo` + `::after` scrim  
3. `.page` — `position: relative; z-index: 1; display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh / 100dvh`  
4. `.grain` at `z-index: 100`

Markup order inside body:

```
.grain
.hero-photo
.page
  .menu-backdrop
  header.header
  main.hero#top
  footer.stats
script
```

---

### Header — 3-column grid

`display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;`  
Padding: `var(--header-y) var(--header-x) 10px`. `z-index: 50; position: relative`.

**Left — logo** `a.logo.appear.appear--scale` → `#top`, `aria-label="Vesper.ai"`.  
`display: inline-flex; align-items: center; gap: 9px; justify-self: start; font-size: var(--logo); font-weight: 600; letter-spacing: -0.03em; color: #fff`.

Mark SVG 22×22, `viewBox="0 0 24 24"`, `fill="currentColor"`, group `transform="rotate(-30 12 12)"`:

- `circle cx="7.3" cy="3.2" r="1.45"`
- `rect x="5.5" y="4.7" width="3.6" height="14.6" rx="1.8"`
- `rect x="14.9" y="4.7" width="3.6" height="14.6" rx="1.8"`
- `circle cx="16.7" cy="20.8" r="1.45"`

Wordmark: `Vesper` + `<span class="logo-suffix">.ai</span>` at `font-weight: 400`.

**Center — nav** `#site-nav`, `aria-label="Primary"`, `display: flex; align-items: center; gap: 8px; justify-self: center`.

| Label | href | appear class |
|---|---|---|
| Benefits | `#benefits` | `appear--scale` |
| How It Works | `#how-it-works` | `appear--soft` |
| FAQs | `#faqs` | `appear--scale` |
| Pricing | `#pricing` | `appear--soft` |

Each link is a **liquid-metal pill**: `height: var(--nav-h); padding: 0 18px; border-radius: 7px; overflow: hidden; position: relative;`  
`border: 1px solid rgba(198,198,198,0.55)`  
`background: linear-gradient(105deg, #050505 0%, #2a2a2a 48%, #4a4a4a 100%)`  
color `#f3f3f3`, `font-size: var(--nav)`, weight 400, `letter-spacing: -0.01em`, `white-space: nowrap`.  
Transition: `background / border-color / box-shadow 0.35s ease`.

Shine `::before`: `linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.16) 50%, transparent 70%)`, idle `translateX(-120%)`, hover `translateX(120%)` over `0.6s ease`.

Hover: border `rgba(235,235,235,0.9)`, gradient `#111 → #3a3a3a 45% → #6a6a6a`, glow `0 0 18px rgba(200,210,230,0.18)`.

**Right — header CTA:** `a.btn.btn-solid.header-cta.appear.appear--scale` “Start for Free” → `#start`, `justify-self: end`.

**Burger** (hidden ≥901px, `display: none` → `display: grid` on phone): 42×42, `border-radius: 6px`, `border: 1px solid var(--border)`, `background: rgba(8,8,8,0.55)`, `z-index: 60`, `aria-controls="site-nav"`, `aria-expanded="false"`, label “Open menu”. Three white bars 16×1.5px, gap 5px, `border-radius: 1px`. Hover: border `rgba(255,255,255,0.32)`, bg `rgba(255,255,255,0.05)`. Open (`body.menu-open`): bar 1 `translateY(6.5px) rotate(45deg)`, bar 2 `opacity: 0`, bar 3 `translateY(-6.5px) rotate(-45deg)`, 0.25s / 0.2s.

---

### Buttons (shared liquid-glass language)

`.btn`: `position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; height: var(--btn-h); padding: 0 16px; border-radius: 6px; font-size: var(--btn); font-weight: 500; letter-spacing: -0.02em; line-height: 1; white-space: nowrap; cursor: pointer`. Transitions 0.35s on background, border, shadow, color, filter.

Shine `::after`: `linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.45) 48%, transparent 76%)`, idle `translateX(-130%)`, hover `translateX(130%)` in `0.65s ease`.

**Solid:**  
`background: linear-gradient(180deg, #ffffff 0%, #e7e7e7 48%, #cfcfcf 100%)`  
`color: #111; border: 1px solid #fff`  
`box-shadow: inset 0 1px 0 rgba(255,255,255,0.95)`  
Hover: `#fff → #f3f6ff 42% → #d5def2`, border `#f2f6ff`,  
`inset 0 1px 0 #fff, 0 0 22px rgba(186,208,255,0.35), 0 8px 18px rgba(255,255,255,0.12)`

Hero solid hover glow is slightly stronger: `0 0 26px rgba(186,208,255,0.4), 0 8px 18px rgba(255,255,255,0.14)`.

**Ghost (header-level):**  
`background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(0,0,0,0.45) 50%, rgba(160,175,200,0.08))`  
`color: #fff; border: 1px solid rgba(198,198,198,0.45)`  
`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12)`  
Hover: `rgba(210,225,255,0.18) → rgba(0,0,0,0.35) 48% → rgba(180,195,220,0.16)`, border `rgba(220,230,255,0.75)`,  
`inset 0 1px 0 rgba(255,255,255,0.22), 0 0 20px rgba(170,200,255,0.22)`

**Hero ghost** (stronger frost):  
`background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(0,0,0,0.5) 46%, rgba(150,170,200,0.1))`  
`border: 1px solid rgba(198,198,198,0.55)`  
`backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px)`  
Hover glow `0 0 24px rgba(170,200,255,0.28)`, border `rgba(220,230,255,0.8)`.

Hero action buttons: height `var(--hero-btn-h)`, padding `0 18px`.

---

### Hero (bottom-centered, NOT vertically centered)

`.hero`: `display: flex; align-items: flex-end; justify-content: center; padding: 8px 24px var(--hero-gap); min-height: 0`.

`.hero-copy`: `position: relative; z-index: 1; flex-direction: column; align-items: center; text-align: center; max-width: var(--copy-max); width: 100%`.

**Badge** `.badge.appear.appear--pop` — text `Operational AI Infrastructure`  
`inline-flex; gap: 8px; margin-bottom: 22px; padding: 9px 15px; border: 0; border-radius: 5px`  
`background: linear-gradient(90deg, #7d7d7d 0%, #2a2a2a 52%, #0a0a0a 100%)`  
color `#f2f2f2`, `font-size: var(--badge)`, weight 400, `letter-spacing: -0.01em`.

Sparkle SVG 18×20, white, `filter: drop-shadow(0 0 3px rgba(255,255,255,0.45))`, path:

```
M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z
```

**H1** two masked lines, Inter 500, `letter-spacing: -0.045em`, `line-height: 1.12`, `#fff`, column, centered:

- Line 1: `Train <em>AI agents</em> on your`
- Line 2: `workflows in minutes.`

`.headline-line`: `display: block; overflow: hidden; padding: 0.06em 0.15em 0.14em`.  
`em`: Instrument Serif italic 400, `font-size: 1.08em`, `letter-spacing: -0.03em`, color **`#9a9a9a`** (not white).

**Lede** `.lede.appear.appear--soft`, `max-width: var(--lede-max)`, `margin-top: 18px`, color `#9a9a9a`, `15.5px`, weight 400, `line-height: 1.55`, `letter-spacing: -0.015em`:

`Deploy adaptive AI agents that learn, execute, and scale operational tasks across your business.`

**Actions** `.hero-actions`: flex, wrap, center, gap `10px`, `margin-top: 26px`.

1. Solid `.appear.appear--btn`: `Start for Free` → `#start`  
2. Ghost `.appear.appear--side`: `See it in action` → `#demo`

---

### Stats footer

`.stats`: flex, `align-items: center; justify-content: space-between; gap: 24px;`  
padding `0 var(--stats-x) var(--stats-y)` and `padding-bottom: max(var(--stats-y), env(safe-area-inset-bottom))`, color `#d8d8d8`.

Each `.stat.appear.appear--stat`: `inline-flex; align-items: center; gap: 14px; font-size: var(--stat-size); letter-spacing: -0.015em; white-space: nowrap`. Icon 20×20 (`#e8e8e8`). Wide avatar icon 38×21.

**1. Dual-pill / workflow icon** (`viewBox="0 0 24 24"`):  
Left rect `x=3.4 y=2.6 w=7.2 h=18.8 rx=3.6` fill linear `#ffffff@0.38 → #3a3a3a@0.62` (`x1=3 y1=2 x2=14 y2=22`).  
Right rect `x=13.4 y=2.6` same size, inverted `#3a3a3a@0.38 → #ffffff@0.62`.  
Connector `x=9.2 y=10.9 w=5.6 h=2.2 rx=1.1` fill `#4a4a4a`.  
Label: `4.2M+ workflows automated`

**2. Download tile:** white rounded square `x=2.4 y=2.4 w=19.2 h=19.2 rx=6.2` fill `#ffffff`. Arrow `#111` stroke-width `1.85` round: vertical `M12 7.1v7.4`, chevron `M8.15 12.35L12 16.2l3.85-3.85`.  
Label: `92% reduction in manual operations`

**3. Three avatars** (`viewBox="0 0 40 22"`, class `stat-icon-wide`):  
- Dark circle `cx=10.2 cy=11 r=9.2` `#2b2b2b` + pale ellipse face `cx=10.2 cy=12.1 rx=4.15 ry=3.7` `#f4f4f4` + two ear triangles + eyes `r=0.7` `#1a1a1a`  
- White circle `cx=20.2` `#ffffff` + black eyes `r=1.7` + nose ellipse + smile path stroke `#111` width `1.2`  
- Orange circle `cx=30.2` `#f26b1d` + white Inter 700 `e` at `x=30.2 y=15.1 font-size=12.5 text-anchor=middle`  
Label: `180+ operational teams onboarded`

---

### Entrance motion (exact)

`.appear` resting opacity is **1** (so the page is never blank if animations fail).  
`animation-duration: 1.05s; animation-fill-mode: both; animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); animation-delay: var(--d, 0.08s)`.  
`both` applies the 0% keyframe during the delay, so they still hide then fade in when animations run.

On each element’s own `animationend`, add `.is-in` (`animation: none; opacity: 1; transform: none; clip-path: none; filter: none`). Same for `.hero-photo.is-in`.

JS fallback: after two `requestAnimationFrame`s, if `el.getAnimations()` has nothing `running` or `finished`, add `.is-in` to every `.appear` and `.hero-photo`.

| Element | Modifier | `--d` |
|---|---|---|
| Logo | `appear--scale` | 0.08s |
| Nav 1 Benefits | `appear--scale` | 0.16s |
| Nav 2 How It Works | `appear--soft` | 0.28s |
| Nav 3 FAQs | `appear--scale` | 0.40s |
| Nav 4 Pricing | `appear--soft` | 0.52s |
| Header CTA + burger | `appear--scale` | 0.34s |
| Badge | `appear--pop` | 0.22s |
| H1 line 1 | `appear--mask` | 0.42s |
| H1 line 2 | `appear--mask` | 0.62s |
| Lede | `appear--soft` | 0.82s, duration **1.25s** |
| Solid CTA | `appear--btn` | 0.96s |
| Ghost CTA | `appear--side` | 1.10s |
| Stat 1 | `appear--stat` | 1.12s |
| Stat 2 | `appear--stat` | 1.28s |
| Stat 3 | `appear--stat` | 1.44s |

Keyframes (all end at opacity 1 / identity transform):

- `in-scale`: `opacity 0, scale(0.84)` → 1  
- `in-soft`: `opacity 0, translateY(14px)` → 0  
- `in-mask`: `opacity 0, translateY(40%)` → 0 (clipped by `.headline-line` overflow)  
- `in-pop`: 0 `scale(0.9)` → 70% `scale(1.03)` → 100% `scale(1)`  
- `in-btn`: `translateY(18px) scale(0.94)` → rest  
- `in-side`: `translateX(22px)` → 0  
- `in-stat`: `translateY(20px)` → 0  
- `in-star` on `.badge-star`, `0.9s`, delay `0.28s`, both: `scale(0.2) rotate(-50deg)` → 65% `scale(1.2) rotate(8deg)` → rest  
- `in-em` on `h1 em`, `1.2s`, delay `0.72s`, both: `opacity 0.35; filter: blur(4px)` → sharp  

`prefers-reduced-motion: reduce`: `transition: none !important; animation: none !important` on `*, *::before, *::after`. Force `.appear, .hero-photo, .hero h1 em, .badge-star` to `opacity: 1; transform: none; clip-path: none; filter: none`.

---

### Responsive (copy these breakpoints)

**≥1600:** logo 17 / mark 24 / nav 15 / nav-h 44 / btn 15 / btn-h 44 / hero-btn 48 / h1 **64** / lede 18 / badge 13.5 / stat 15 / header 28×64 / stats 96×44 / copy 980 / lede-max 540. Nav pad `0 20px`. Badge mb 26, lede mt 22, actions mt 30 gap 12. Icons 22, wide 45×24.

**≥1920:** logo 18 / mark 26 / nav 16 / nav-h 48 / btn 16 / btn-h 48 / hero-btn 52 / h1 **76** / lede 20 / badge 14.5 / stat 16 / header 32×80 / stats 120×52 / copy 1120 / lede-max 620. Nav gap 10, pad `0 22px`. Buttons pad `0 22px`. Badge pad `10px 15px`. Wide icon 48×26.

**≥2560:** h1 **88**, lede 22, header-x 120, stats-x 160, copy 1280, lede-max 680.

**1280–1599:** h1 54, lede 16, header-x 48, stats-x 80, copy 900.

**901–1279:** logo 15, nav 13, nav-h 36, btn 13, btn-h 38, hero-btn 40, h1 **42**, lede 15, badge 12, stat 12.5, header 16×28, stats 36×28, hero-gap 64, copy 760, lede-max 440. Nav pad `0 14px`. Badge mb 16, lede mt 14, actions mt 20.

**≥901 and max-height 850:** header-y 14, stats-y 24, hero-gap 48, h1 40; badge mb 12, lede mt 12, actions mt 16.

**≥901 and max-height 720:** h1 34, lede 14, hero-gap 32, stats-y 18, nav-h 30, btn-h 34, hero-btn 36, badge mb 8.

**≥901 desktop lock:** `html, body { height: 100%; overflow: hidden }`. `.page { height: 100vh / 100dvh; overflow: hidden }`. One frame, **no scroll**.

**≤900 phone:** no 100vh lock; `html/body` `height: auto; overflow-y: auto`. Header `grid-template-columns: 1fr auto auto`, gap 8, safe-area padding. Logo / CTA / burger `z-index: 80`. Burger shown.

Full-screen menu: `.menu-backdrop` `display: block; position: fixed; inset: 0; z-index: 40; background: rgba(8,8,8,0.42)`, idle `opacity: 0; visibility: hidden`. Open: opacity 1 + **`backdrop-filter: blur(24px)`**, 0.28s. Nav becomes full-viewport column, `z-index: 45`, transparent, centered, gap 12, padding `96px 22px 32px` with `padding-top: max(96px, calc(env(safe-area-inset-top) + 88px))`. Links full-width, height 56, `font-size: 19px`, `border-radius: 10px`. Escape / nav click / resize ≥901 closes. Toggle `aria-expanded` and label Open/Close menu. `body.menu-open { overflow: hidden }`.

Hero pad `20px 20px 64px`, still `align-items: flex-end`. Stats **column**, centered, gap 16, `white-space: normal`. Copy/lede max-width 100%. Tokens: logo 16, btn 15 / 46, hero-btn 48, h1 **36**, lede 16.5, badge 13.5, stat 15, header 16×18, stats 20×28, hero-gap 36.

**≤560:** h1 34, lede 16, header-x 16. Hero actions **column**, buttons `width: 100%`.

---

### JS (only this)

1. Each `.appear` → own `animationend` → add `is-in` (`once: true`).  
2. If animations are not running after two rAFs, force `.is-in` on all `.appear` and `.hero-photo`.  
3. Burger toggles `body.menu-open`.  
4. Nav links and Escape close the menu.  
5. Resize to `(min-width: 901px)` closes the menu.

---


---

<!-- END HERO PROMPT -->

Rules for handling it:

- Implement the hero exactly as written. Where it conflicts with the reject list above, the hero prompt wins for the hero only.
- Hero first: after the foundation, build the hero in isolation, then extract its palette, type and motion language into the design tokens. The rest of the site is designed to sit with it.
- Hero copy comes from the owner. Do not rewrite it.
- It must meet section 9: poster fallback, reduced motion, small-screen variant, no layout shift, header remains usable while it loads.

## 11. Brand assets and skills

- Logo files in `/public/brand/` (supplied by the owner). Derive the palette from the real logo. If it is missing, stop and ask.
- Skills to run: <!-- OWNER: paste the names or commands of the impeccable and unslop skills here, and note where they are installed. -->
  After every phase, run them against every route changed in that phase and fix the findings before reporting done.

## 12. Working agreement and phase gate

- Use planning mode first. Show the plan, then build. Do one phase per session and do not start the next one.
- Never add features, pages or sections that are not in this file or the phase prompt.
- If information is missing or two instructions conflict, stop and ask. Never fill the gap.
- Commit at the end of each phase as `phase-N: summary`.

A phase is not done until you report all of the following:

1. Typecheck, lint, content validation and production build pass.
2. Screenshots of every changed route at 375, 768 and 1440 px, taken in the browser, with the issues you found and fixed.
3. Keyboard-only walkthrough and `prefers-reduced-motion` checked.
4. The skills in section 11 run, with findings listed and fixed.
5. A self-audit against the section 6 reject list and the section 7 banned words, naming any violation you removed.
6. Every `MISSING` item added to `content/TODO.md`.
7. No console errors or hydration warnings.
