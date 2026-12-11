# OGS Softwares — Design Plan

## 1. Palette (5 Named Hex Colors)

Derived from the monochrome, high-contrast Section 10 hero (`#000000` canvas, `#ffffff` ink, `#9a9a9a` secondary ink, and cool steel-blue hover tint `#bad0ff`) so the corporate sections below the hero sit cleanly beneath it without jarring shifts or decorative gradients.

| Token | Name | Hex | Role |
|---|---|---|---|
| `--color-canvas` | Void Black | `#090A0C` | Primary page canvas below hero; matches `#000000` hero transition cleanly without a harsh white flash |
| `--color-surface` | Slate Panel | `#121418` | Elevated record rows, project tiles, and form inputs |
| `--color-ink` | Pure White | `#F5F6F8` | Primary headings and body copy (high contrast on `#090A0C` and `#121418`) |
| `--color-ink-muted` | Ash Grey | `#9A9CA2` | Secondary descriptions, metadata, and captions |
| `--color-accent` | Steel Ice | `#BAD0FF` | Primary interactive focus ring, active priority indicator, and primary action button fill (paired with `#090A0C` text) |
| `--color-border` | Graphite Line | `#262A32` | Subtle structural borders (`1px`) separating sections and record rows |

*(Zero purple/pink gradients, zero acid-green/vermilion accents, zero warm cream/terracotta, zero glassmorphism blobs below the hero.)*

## 2. Typography & Candidate Pairings

Section 6 rules prohibit `Inter, Roboto, Arial, Open Sans, Poppins, Montserrat, Space Grotesk` as display type below the hero. Body line length is capped at `<= 68ch` (`max-w-[68ch]`, well under the 75-character ceiling).

### Candidate Pairings Evaluated on Homepage Headline & Body

1. **Candidate A — `Instrument Sans` (display & UI) + `IBM Plex Mono` (project codes only)**
   - *Result:* Shares geometric proportions and optical rhythm with the hero's `Instrument Serif`, keeping a unified family feel while cleanly avoiding `Inter` as display type. `IBM Plex Mono` gives `OG-001`..`OG-050` tabular precision without dominating small UI labels.
2. **Candidate B — `Plus Jakarta Sans` (display) + `Source Sans 3` (body)**
   - *Result:* Too rounded and consumer-SaaS in feel for enterprise and government buyers.
3. **Candidate C — `Newsreader` (display serif) + `Work Sans` (body)**
   - *Result:* Overly editorial for a diversified software and gaming engineering firm; clashes with the quiet technical register.

**Selected Pairing:** **Candidate A — `Instrument Sans` (`--font-instrument-sans`) + `IBM Plex Mono` (`--font-ibm-plex-mono` strictly for project codes such as `OG-001`)**, self-hosted via `next/font/google`.

## 3. Layout Concept & ASCII Wireframes

### Homepage (`/`)

Sections follow `AGENTS.md` Section 4 in exact order, alternating compositions so no two consecutive sections share the same layout:

```text
+-----------------------------------------------------------------------+
| [Hero - Section 10 full-viewport frame]                               |
|  Logo | CMS Nav Pills | Start for Free                                |
|  Badge + H1 + Lede + Actions + 3 Operational Metrics                  |
+-----------------------------------------------------------------------+
| 1. Introduction (Asymmetric 2-column split: Heading left | Copy right)|
+-----------------------------------------------------------------------+
| 2. Vision / Mission / Objectives (3-column definition band, border-t) |
+-----------------------------------------------------------------------+
| 3. Verticals Overview (4-row interactive index list, Gaming=Priority) |
+-----------------------------------------------------------------------+
| 4. Featured Projects (Single card grid, max 3 columns, real records)  |
+-----------------------------------------------------------------------+
| 5. Partnerships & Contact (Split callout band: action links left/right)|
+-----------------------------------------------------------------------+
| 6. Latest News (Horizontal record rows — renders ONLY if news exists) |
+-----------------------------------------------------------------------+
| Footer (Site settings legal info + generated columns + verticals)     |
+-----------------------------------------------------------------------+
```

### Project Detail Page (`/projects/[slug]`)

```text
+-----------------------------------------------------------------------+
| SiteHeader (Brand | Verticals + Links)                                |
+-----------------------------------------------------------------------+
| Breadcrumb: Projects / [Vertical] / [Code]                            |
| [Project Code Badge: OG-001]  Title (H1)                              |
| Metadata Strip: Status | Type | Platforms | Release Date | Progress   |
+-----------------------------------------------------------------------+
| Left (8 cols):                    | Right (4 cols):                   |
| - Short + Long Description        | - Milestones checklist & progress |
| - Media Gallery / Video-on-click  | - External store / website links  |
|   (or ProjectCodeTile if no media)|                                   |
+-----------------------------------------------------------------------+
| SiteFooter                                                            |
+-----------------------------------------------------------------------+
```

## 4. Alignment & Scale Rules

- Left-aligned text by default across all corporate sections below the hero.
- Container max width: `1200px` (`75rem`), horizontal padding `1.25rem` (mobile) to `2.5rem` (desktop).
- Vertical section rhythm: `5rem` (`80px`) mobile, `7rem` (`112px`) desktop, separated by `1px solid var(--color-border)`.
- Radius scale tied to element size: `4px` (badges/inputs), `6px` (buttons), `8px` (media frames/project cards).
- Shadows reserved strictly for overlays/menus.
- No two consecutive sections share the same composition (split prose -> definition band -> vertical index rows -> single project card grid -> split CTA band -> news rows).

## 5. Design Principles

1. **Proof by code and output:** Project codes (`OG-001`), statuses, and platforms are primary structural data, never decorative terminal chrome.
2. **Silence where data is absent:** Unsupplied CMS sections omit cleanly in production and show explicit `MISSING:` markers in development only.
3. **One card grid maximum per page:** Only real CMS records (`projects`, `people`, `news`, `jobs`) ever render as cards.
4. **Restraint below the hero:** All heavy motion lives in the Section 10 hero; corporate sections use instant clarity and `150–200ms` state feedback only.
5. **Accessibility and speed first:** Semantic landmarks, visible `2px` `#BAD0FF` focus outlines, WCAG AA contrast on `#090A0C`/`#121418`, and `prefers-reduced-motion` support everywhere.

## 6. Reject-List Self-Audit

| Reject-list rule | Check & Revision |
|---|---|
| Warm cream + high-contrast serif + terracotta | Avoided; dark obsidian `#090A0C` + `#F5F6F8` + `#BAD0FF` derived from hero |
| Near-black + acid-green or vermilion | Avoided; accent is cool steel ice `#BAD0FF`, never neon green/red |
| Newspaper hairline rules everywhere, zero radius | Avoided; `4px–8px` radius scale and spacious section rhythm |
| SaaS card kit (same radius, grey shadow, gradients) | Avoided; zero drop shadows on cards, zero gradient washes |
| Purple/blue-pink gradients, glow orbs, glassmorphism | Avoided below the hero (hero keeps Section 10 spec) |
| Icon-in-circle above heading, emoji | Avoided; zero emojis, zero decorative icon circles |
| Three-column identical card grid as default | Revised so homepage uses asymmetric split, vertical index rows, and at most ONE card grid for real `projects` records |
| All-caps tracked eyebrows / middle-dot labels | Avoided; sentence-case labels everywhere, no `A · B · C` or `WORD — fragment` |
| One headline word in different color/italic | Avoided below hero (hero follows Section 10 spec) |
| Monospace for small labels by default / fake `01, 02` | Revised so `IBM Plex Mono` is used solely on real CMS project codes (`OG-001`), never on non-sequence markers |
| Banned display fonts (`Inter`, `Space Grotesk`, etc.) | Avoided below hero by using `Instrument Sans` |
