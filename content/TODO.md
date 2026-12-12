# Content and Configuration TODO

Items listed below are intentionally left open until confirmed by OGS Softwares before launch. Nothing is guessed or fabricated in the codebase.

## Pending Launch Confirmations (from Developer Brief)

- [ ] **Exact registered address** (`siteSettings.registeredAddress`) — Provide full legal registered address exactly as it should appear in the footer and `/contact` page (currently only public location `Mangaluru, Karnataka, India` is noted).
- [ ] **Official social links** (`siteSettings.socialLinks`) — Provide exact profile URLs if official social accounts are active (currently empty; none invented).
- [ ] **Open Graph image** (`siteSettings.defaultSeo.ogImage`) — Supply approved OGS brand artwork and hosted absolute URL (currently using generated fallback).
- [ ] **Legal name verification** (`siteSettings.legalCompanyName`) — Confirm exact capitalisation/suffix from the incorporation certificate (`OGS Softwares PVT LTD` vs `Pvt. Ltd.`).
- [ ] **20+ applications/software target** — Confirm what counts as a product and whether there is a public deadline before publishing it as a dated commitment.
- [ ] **Legal pages** (`content/pages/` with `type: legal`) — Supply Privacy Policy and Terms & Conditions text for `/legal/privacy-policy` and `/legal/terms`.
- [ ] **Transactional email & Turnstile** — Configure `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and `TURNSTILE_SECRET_KEY` in production environment variables.
