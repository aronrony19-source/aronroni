# Aron Roni — Editorial Portfolio & Digital Exhibition

Official website: **https://aronroni.vercel.app**

An interactive, typographic personal portfolio designed around Swiss international grid discipline, Japanese editorial negative space, vintage printed-paper aesthetics, and tactile GSAP motion — engineered for technical SEO, accessibility, privacy-first analytics, and Vercel production hosting.

## Documentation Index

- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Colour tokens across 5 themes, typography, paper texture, and design guardrails
- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) — Component architecture, responsive layout, and GSAP animation strategy
- [SEO_AUDIT.md](./SEO_AUDIT.md) — Pre-implementation technical SEO, performance, and semantic audit
- [SEO_IMPLEMENTATION_PLAN.md](./SEO_IMPLEMENTATION_PLAN.md) — Complete SEO, structured data, privacy, and security architecture
- [SEO_IMPLEMENTATION_REPORT.md](./SEO_IMPLEMENTATION_REPORT.md) — Implemented features, verified checks, and pending external setup
- [GOOGLE_SEARCH_CONSOLE_SETUP.md](./GOOGLE_SEARCH_CONSOLE_SETUP.md) — Search Console & Bing Webmaster setup guide
- [GOOGLE_ANALYTICS_SETUP.md](./GOOGLE_ANALYTICS_SETUP.md) — GA4, GTM, Clarity, Consent Mode v2, and Vercel Analytics guide
- [PERSONAL_BRAND_SEO_GUIDE.md](./PERSONAL_BRAND_SEO_GUIDE.md) — Off-page authority & personal brand guide for **Aron Roni**
- [SEO_MONITORING_GUIDE.md](./SEO_MONITORING_GUIDE.md) — Looker Studio & Core Web Vitals monitoring guide
- [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) — Pre-flight and post-deploy verification checklist

## Directory Routes

- `/` — Viewport-sized exhibition hero with interactive `A r o n / R o n i` typography
- `/profile` — Editorial profile spread & compressed WebP portrait (`/images/aron-roni-portrait.webp`)
- `/skills` — Interactive technical interests index (`C++`, `Python`, `Data Analysis`, `Problem-Solving`, `AI`)
- `/approach` — Five-part editorial approach & vision manifesto
- `/works` & `/works/[slug]` — Museum-style project archive & case-study spreads
- `/journal` & `/journal/[slug]` — Editable technical journal system with `Article` JSON-LD
- `/contact` — Editorial closing spread & colophon
- `/privacy` — Privacy notice and interactive analytics consent preferences

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editing Content

- **Profile, Socials & Projects:** [src/config/portfolio.ts](./src/config/portfolio.ts)
- **Journal Articles:** [src/config/journal.ts](./src/config/journal.ts)
- **Canonical Domain & Telemetry IDs:** [src/config/site.ts](./src/config/site.ts) and `.env.example`

## Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run verify:seo
```
