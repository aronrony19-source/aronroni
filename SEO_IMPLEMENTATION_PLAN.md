# Aron Roni — SEO, Analytics & Digital Brand Implementation Plan

## 1. Guiding Principles

- **Zero Design Regression:** Preserve all 5 CSS-variable themes (including Warm Ochre and Vintage Blue), `Bodoni Moda` / `IBM Plex Sans` / `IBM Plex Mono` typography, diagonal header stripes, paper grain, interactive 8-letter canvas, and directory transitions.
- **Honesty & Accuracy:** No keyword stuffing, no hidden SEO text, no fabricated credentials, no fake projects or articles, and no duplicated analytics hits.
- **Canonical Production Domain:** `https://aronroni.vercel.app` (`NEXT_PUBLIC_SITE_URL`).

---

## 2. Architecture & File Changes

### A. Centralized Identity, Site URL & Journal Configuration
- **`src/config/site.ts`**: Production URL normalization (`https://aronroni.vercel.app`), Vercel preview detection (`VERCEL_ENV !== "production"`), environment variable accessors (`GA4`, `GTM`, `Clarity`, `Google Verification`, `Bing Verification`).
- **`src/config/portfolio.ts`**: Enriched canonical person identity (`name`, `alternateName`, `url`, `image`, `description`, `knowsAbout`, `sameAs`, `email`).
- **`src/config/journal.ts`**: Editable typed technical journal system (`JournalArticle[]`, empty by default until Aron publishes genuine articles, with full schema & route support).

### B. SEO Metadata, Structured Data, Sitemap & Robots
- **`src/lib/seo.ts`**: Reusable metadata builder per route (unique titles, descriptions, canonical URLs, `robots` preview guard, Open Graph, Twitter/X Cards).
- **`src/lib/structured-data.ts`**: JSON-LD `@graph` builder using stable `@id` anchors (`https://aronroni.vercel.app/#website`, `https://aronroni.vercel.app/#person`, page-level `ProfilePage`, `AboutPage`, `ContactPage`, `CollectionPage`, `BreadcrumbList`, `ImageObject`, `SoftwareSourceCode`/`CreativeWork`, `Article`).
- **`src/app/sitemap.ts`**: Dynamic `/sitemap.xml` covering `/`, `/profile`, `/skills`, `/approach`, `/works`, `/works/[slug]`, `/journal`, `/journal/[slug]`, `/contact`, `/privacy`.
- **`src/app/robots.ts`**: Dynamic `/robots.txt` allowing crawl of public routes on production and disallowing indexing on preview deployments.
- **`public/llms.txt`**: Concise machine-readable identity & route index (explicitly documented as experimental, non-ranking metadata).

### C. Social Sharing Assets & Image Optimization
- **`public/images/aron-roni-portrait.webp`**: Compressed WebP portrait generated from the supplied `aronroni.png` with explicit `width` and `height` and descriptive `alt="Portrait of Aron Roni"`.
- **`src/app/opengraph-image.tsx`**: `1200 × 630` editorial Warm Ochre / vintage-paper OG sharing image featuring `"Aron Roni"` and `"Portfolio, Programming & Data Analytics"`.
- **`src/app/icon.tsx` & `src/app/apple-icon.tsx`**: Crisp editorial brand icon (`AR` / registration motif in Warm Ochre & dark ink).

### D. Semantic HTML & Route Completeness
- **`src/components/hero/InteractiveLetters.tsx`**: Mark decorative 8-letter canvas `aria-hidden="true"` and `tabIndex={-1}` on individual letter buttons so screen readers encounter the single semantic `<h1>` cleanly.
- **`src/components/hero/HeroCanvas.tsx`**: Render **one** `<h1>Aron Roni</h1>` in the DOM (responsive CSS positioning instead of duplicate desktop/mobile headings).
- **Heading Hierarchy Fix**: Ensure `/profile`, `/skills`, `/approach`, `/works`, `/journal`, `/contact`, and `/privacy` each have exactly one `<h1>`.
- **New Routes**:
  - `src/app/journal/page.tsx` & `src/app/journal/[slug]/page.tsx`
  - `src/app/privacy/page.tsx`
  - `src/app/not-found.tsx`
- **`next.config.ts`**: Permanent redirects (`/about` → `/profile`, `/projects` → `/works`, `/projects/:slug` → `/works/:slug`) and HTTP security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

### E. Privacy-First Analytics & Telemetry
- **`src/context/ConsentContext.tsx` + `src/components/privacy/ConsentBanner.tsx`**: Editorial consent banner and preference drawer styled exclusively with `--bg-paper`, `--ink-primary`, `--ink-secondary`, and `--grid-line` (zero rounded bloat, zero dark patterns), integrated with **Google Consent Mode v2** (`default: denied` for `analytics_storage` and `ad_storage`).
- **`src/lib/analytics.ts`**: Consent-aware event dispatcher supporting GA4 (`gtag`), GTM (`dataLayer`, skipping direct GA4 script load when `NEXT_PUBLIC_GTM_ID` is set to prevent duplicate tracking), and safe event payload sanitization (never transmits PII/emails/form contents).
- **`src/components/analytics/AnalyticsScripts.tsx`**: Production-only loader for GA4 / GTM, Microsoft Clarity (consent-gated + `clarity('mask')` privacy posture), Vercel Analytics (`@vercel/analytics/next`), and Vercel Speed Insights (`@vercel/speed-insights/next`).

### F. Automation, CI/CD & Documentation Deliverables
- **`scripts/verify-seo.mjs`** & **`.github/workflows/seo-ci.yml`**: Post-build automated verification for titles, descriptions, canonicals, single `<h1>`, image `alt`, JSON-LD parseability, sitemap/robots output, and internal links.
- **Docs**: `SEO_IMPLEMENTATION_REPORT.md`, `GOOGLE_SEARCH_CONSOLE_SETUP.md`, `GOOGLE_ANALYTICS_SETUP.md`, `PERSONAL_BRAND_SEO_GUIDE.md`, `SEO_MONITORING_GUIDE.md`, `DEPLOYMENT_CHECKLIST.md`, updated `README.md`, and `.env.example`.
