# Aron Roni Portfolio — Technical SEO, Analytics & Brand Visibility Audit

**Audit Date:** December 14, 2026  
**Target Production Domain:** `https://aronroni.vercel.app`  
**Primary Brand Keyword:** `Aron Roni`

---

## 1. Repository & Stack Inventory

- **Framework & Runtime:** Next.js `15.5.29` (App Router), React `19.0.0`, TypeScript `5.8.2`, Node.js `v26.13.0`
- **Styling & Fonts:** Tailwind CSS `4.1.0` (`@tailwindcss/postcss`), CSS custom properties (`data-theme` 5-theme system), self-hosted `@fontsource/bodoni-moda`, `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`
- **Motion:** GSAP `3.12.7` + `ScrollTrigger`
- **Existing Routes (Static / SSG):**
  - `/` (`8.54 kB` / `136 kB` First Load JS)
  - `/profile` (`4.16 kB` / `155 kB`)
  - `/skills` (`4.37 kB` / `156 kB`)
  - `/approach` (`4.5 kB` / `156 kB`)
  - `/works` (`4.69 kB` / `139 kB`)
  - `/works/[slug]` (`2.4 kB` / `136 kB`, dynamic SSG via `generateStaticParams`)
  - `/contact` (`3.96 kB` / `155 kB`)
- **Image Assets:**
  - `public/aronroni.png` (`2,983,315 bytes`, `1199 × 1312` PNG) — raw uncompressed PNG served via standard `<img>` (`images.unoptimized: true` in `next.config.ts`)
- **Existing SEO / Analytics / Environment Configuration:**
  - `robots.txt`: **Missing**
  - `sitemap.xml`: **Missing**
  - JSON-LD Structured Data (`Person`, `ProfilePage`, `WebSite`, `BreadcrumbList`, etc.): **Missing**
  - Canonical URLs & `metadataBase`: **Missing**
  - Open Graph & Twitter/X Card metadata + `1200×630` sharing image: **Missing**
  - Favicons (`icon`, `apple-icon`): **Missing**
  - Search Console / Bing verification meta tags: **Missing**
  - Google Analytics 4 / GTM / Microsoft Clarity / Vercel Analytics / Speed Insights: **Missing**
  - Privacy & Consent Management + `/privacy` route: **Missing**
  - Security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`): **Missing**
  - `.env.example`: **Missing**

---

## 2. Detailed Findings & Risks

### Critical SEO & Brand Visibility Risks
1. **No `metadataBase` or Canonical URLs:** Pages lack `alternates.canonical` and Open Graph `url` anchored to `https://aronroni.vercel.app`, risking duplicate indexing across Vercel preview URLs (`*.vercel.app`) and query-string variations.
2. **Preview Deployment Indexing Risk:** No `X-Robots-Tag: noindex, nofollow` or environment-aware `robots` directive prevents Vercel preview/branch deployments from competing with `https://aronroni.vercel.app` in Google Search.
3. **Duplicate `<h1>` & Decorative Button Noise on `/`:** `HeroCanvas.tsx` currently renders two `<h1>Aron Roni</h1>` elements in the DOM (one inside desktop `hidden md:flex` `<aside>`, one inside `md:hidden` mobile block), while `InteractiveLetters.tsx` exposes 8 decorative letter buttons (`A`, `r`, `o`, `n`, `R`, `o`, `n`, `i`) to screen readers without `aria-hidden="true"`.
4. **Missing `<h1>` on Inner Routes:** `/profile`, `/skills`, `/approach`, and `/contact` currently use `<h2>` / `<h3>` without a dedicated page-level `<h1>`.
5. **No Machine-Readable Entity Graph (JSON-LD):** Search engines and AI answer engines lack explicit `@id`-linked Schema.org `Person`, `ProfilePage`, `WebSite`, `BreadcrumbList`, `AboutPage`, and `ContactPage` structured data asserting **"Aron Roni"** as a clear personal entity.
6. **Generic Homepage Title & No Social Assets:** Homepage title is `"Aron Roni — Personal Portfolio & Digital Exhibition"` rather than the targeted `"Aron Roni | Portfolio, Programming & Data Analytics"`. No Open Graph `1200×630` card, SVG favicon, or Apple touch icon exists.

### Performance & Core Web Vitals Risks
1. **Oversized Uncompressed Portrait (`2.98 MB` PNG):** `public/aronroni.png` is nearly 3 MB and loaded via an unoptimized `<img>` without `width`/`height` attributes or WebP compression, harming LCP and CLS on `/profile`.
2. **No Explicit `custom 404` Editorial Experience:** Only default Next.js `_not-found` (`997 B`) exists without editorial navigation back to `https://aronroni.vercel.app`.

### Content & URL Architecture Gaps
1. **Missing Editorial Journal & Privacy Routes:** No `/journal` + `/journal/[slug]` system for authentic technical writing, and no `/privacy` page explaining analytics consent and telemetry controls.
2. **Missing Alias Redirects:** Users or external links visiting `/about` or `/projects` currently receive 404 instead of permanent redirects to `/profile` and `/works`.

---

## 3. Recommended Improvements (Preserving Visual Design)

1. Configure `metadataBase` (`https://aronroni.vercel.app`), page-specific titles/descriptions, canonicals, and preview-deployment `noindex` gating across all routes.
2. Build a unified JSON-LD `@graph` helper linking `WebSite`, `Person` (`#person`), `ProfilePage`, `WebPage`/`AboutPage`/`ContactPage`, `CollectionPage`, `BreadcrumbList`, `ImageObject`, `SoftwareSourceCode`/`CreativeWork`, and `Article`.
3. Add dynamic `/sitemap.xml`, `/robots.txt`, and optional `/llms.txt` index using `https://aronroni.vercel.app`.
4. Fix semantic HTML: single `<h1>` per page, `aria-hidden="true"` on decorative scattered letters, and explicit `width`/`height` + WebP conversion (`public/images/aron-roni-portrait.webp`) for Aron's portrait.
5. Add `/journal`, `/journal/[slug]`, `/privacy`, and custom `not-found.tsx`, plus permanent redirects from `/about` → `/profile` and `/projects` → `/works`.
6. Integrate consent-aware GA4 (`Google Consent Mode v2`), optional GTM (with duplicate-GA4 guard), optional Microsoft Clarity, Vercel Analytics, Vercel Speed Insights, and an editorial consent banner styled with the portfolio's CSS variables.
7. Harden `next.config.ts` with security headers and create CI/CD validation (`scripts/verify-seo.mjs` + `.github/workflows/seo-ci.yml`) and complete documentation deliverables.
