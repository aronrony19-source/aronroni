# Production Deployment Checklist — `https://aronroni.vercel.app`

## 1. Repository Pre-Flight (Local / CI)
- [ ] `npm run typecheck` passes with 0 errors
- [ ] `npm run lint` passes with 0 warnings/errors
- [ ] `npm run build` succeeds cleanly
- [ ] `npm run verify:seo` passes all metadata, canonical, sitemap, robots, JSON-LD, and single-H1 assertions
- [ ] Verified `src/config/portfolio.ts` links (`GitHub`, `LinkedIn`, `Email`) point to Aron Roni's actual live accounts
- [ ] `.env.local` or secrets are **not** committed to git

## 2. Vercel Project Configuration
- [ ] Production domain assigned: `https://aronroni.vercel.app`
- [ ] HTTPS & automatic HTTP-to-HTTPS redirect active
- [ ] **Environment Variables (Production)**:
  - `NEXT_PUBLIC_SITE_URL=https://aronroni.vercel.app`
  - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` *(once created in GSC)*
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID=<G-XXXXXXXXXX>` *(optional)*
  - `NEXT_PUBLIC_GTM_ID=<GTM-XXXXXXX>` *(optional; omit if using direct GA4)*
  - `NEXT_PUBLIC_BING_VERIFICATION=<token>` *(optional)*
  - `NEXT_PUBLIC_CLARITY_ID=<id>` *(optional)*
- [ ] **Preview Deployments:** Automatic `X-Robots-Tag: noindex, nofollow` verified via `VERCEL_ENV === "preview"` in `next.config.ts` and `robots.ts`
- [ ] **Vercel Analytics** & **Vercel Speed Insights** enabled in Vercel Dashboard

## 3. Post-Deploy Live Verification
- [ ] Visit `https://aronroni.vercel.app/` and confirm HTTP `200`, Warm Ochre / Vintage Blue themes, portrait WebP load, and directory transitions
- [ ] Visit `https://aronroni.vercel.app/sitemap.xml` and `https://aronroni.vercel.app/robots.txt`
- [ ] Visit `https://aronroni.vercel.app/opengraph-image` and verify `1200×630` card renders cleanly
- [ ] Inspect response headers (`curl -I https://aronroni.vercel.app`) for `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, and `Referrer-Policy`
- [ ] Test Structured Data in [Schema.org Validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Run Google Lighthouse on `https://aronroni.vercel.app/` (Performance, Accessibility, Best Practices, SEO)

## 4. Search Engine & Analytics Onboarding (Manual External Accounts)
- [ ] Verify `https://aronroni.vercel.app` in Google Search Console
- [ ] Submit `https://aronroni.vercel.app/sitemap.xml`
- [ ] Request indexing for `/`, `/profile`, `/skills`, `/approach`, `/works`, `/contact`
- [ ] Verify property & submit sitemap in Bing Webmaster Tools
- [ ] Test GA4 DebugView after clicking **Accept** on the privacy banner
