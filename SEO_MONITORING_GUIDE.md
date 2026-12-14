# SEO & Analytics Monitoring Guide (Looker Studio)

Combine **Google Search Console** and **Google Analytics 4** in Looker Studio to track **Aron Roni**'s organic visibility, engagement, and technical health without exposing private analytics publicly.

---

## 1. Connect Data Sources in Looker Studio

1. Open [Looker Studio](https://lookerstudio.google.com/) and create a new private report.
2. Add **Search Console** (both **Site Impression** and **URL Impression** tables) for `https://aronroni.vercel.app`.
3. Add **Google Analytics 4** for your **Aron Roni Portfolio** property.
4. Keep report sharing restricted to your own Google account.

---

## 2. Recommended Dashboard Pages & Metrics

### Page 1 — Branded Search Performance (GSC)
- **Scorecards:** Total Impressions, Total Clicks, Average CTR, Average Position
- **Filtered Scorecard / Table (`Query contains "aron roni"`):**
  - `Aron Roni`
  - `Aron Roni Portfolio`
  - `Aron Roni GitHub` / `Aron Roni Projects`
- **Indexed URL Table:** Landing Page, Impressions, Clicks, CTR, Position

### Page 2 — Organic Acquisition & Engagement (GA4)
- **Sessions by Source / Medium** (`google / organic`, `bing / organic`, direct, GitHub/LinkedIn referrals)
- **Top Landing Pages** (`/`, `/profile`, `/skills`, `/works`, `/journal`, `/contact`)
- **Device Category Breakdown** (Mobile vs Desktop vs Tablet)
- **Custom Event Counts:** `project_view`, `project_click`, `article_view`, `github_click`, `linkedin_click`, `email_click`, `scroll_depth`

### Page 3 — Core Web Vitals & Performance (Vercel Speed Insights + GSC)
- Track real-user **LCP**, **INP**, **CLS**, and **TTFB** in Vercel Dashboard → **Speed Insights**.
- Cross-check Google Search Console → **Core Web Vitals** once URL-level field data populates.

---

## 3. Monthly Review Cadence

1. Verify `sitemap.xml` status has zero errors in Search Console.
2. Review newly discovered queries to inform genuine `/journal` articles or `/works` case studies.
3. Confirm Lighthouse CI / `npm run verify:seo` remains green on every release.
