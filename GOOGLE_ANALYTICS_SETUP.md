# Analytics Setup Guide (GA4, GTM, Microsoft Clarity & Vercel)

This portfolio ships with consent-aware, production-only analytics architecture preventing duplicate tracking and protecting visitor privacy.

---

## 1. Active Telemetry Integrations

| Integration | Activation Condition | Tracking Scope |
|---|---|---|
| **Vercel Web Analytics** | `@vercel/analytics/next` active on Vercel | Cookieless aggregate pageviews & referrers |
| **Vercel Speed Insights** | `@vercel/speed-insights/next` active on Vercel | Real-user Core Web Vitals (LCP, INP, CLS, TTFB) |
| **Google Analytics 4 (GA4)** | `NEXT_PUBLIC_GA_MEASUREMENT_ID` set + no `NEXT_PUBLIC_GTM_ID` + user accepts consent | Pageviews, acquisition, devices, custom portfolio events |
| **Google Tag Manager (GTM)** | `NEXT_PUBLIC_GTM_ID` set + user accepts consent | Centralized container + `dataLayer` events |
| **Microsoft Clarity** | `NEXT_PUBLIC_CLARITY_ID` set + user accepts consent | Heatmaps, scroll maps, rage/dead-click diagnostics |

> **Duplicate GA4 Prevention:** When `NEXT_PUBLIC_GTM_ID` is defined, `src/components/analytics/AnalyticsScripts.tsx` automatically skips loading direct `gtag.js` so GA4 cannot double-count page views.

---

## 2. Configure Google Analytics 4 (GA4)

1. Open [Google Analytics](https://analytics.google.com/) and create a GA4 Property named **Aron Roni Portfolio**.
2. Create a **Web** data stream for `https://aronroni.vercel.app`.
3. Copy the Measurement ID (`G-XXXXXXXXXX`).
4. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in Vercel **Production** environment variables and redeploy.

### Tracked Custom Events (Consent-Gated)
- `navigation_click` — Header or directory pager navigation
- `theme_change` — Switching between the 5 colour palettes
- `project_click` / `project_view` — Opening a project from `/works` and viewing `/works/[slug]`
- `article_view` — Viewing an editorial journal post on `/journal/[slug]`
- `github_click`, `linkedin_click`, `email_click`, `external_link_click` — Outbound channel clicks (email addresses are never sent)
- `scroll_depth` — `25%`, `50%`, `75%`, and `90%` milestones

---

## 3. Optional Google Tag Manager (GTM)

If you prefer managing GA4 or future tags inside GTM:
1. Create a Web container in [Google Tag Manager](https://tagmanager.google.com/).
2. Copy the `GTM-XXXXXXX` container ID.
3. Set `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` in Vercel Production environment variables.
4. Configure a GA4 Configuration tag inside GTM triggered on **All Pages** and custom event triggers matching the `dataLayer` event names above.

---

## 4. Optional Microsoft Clarity

1. Create a project in [Microsoft Clarity](https://clarity.microsoft.com/) for `https://aronroni.vercel.app`.
2. Copy the Project ID and set `NEXT_PUBLIC_CLARITY_ID` in Vercel Production.
3. Clarity loads **only** in production after the visitor grants analytics consent.

---

## 5. Validate Events with GA4 DebugView

1. Install the **Google Analytics Debugger** browser extension or open Chrome DevTools.
2. Visit `https://aronroni.vercel.app`, click **Accept** on the privacy banner, and navigate across `/profile`, `/skills`, `/works`, and `/contact`.
3. Open **GA4 → Admin → DebugView** to confirm single `page_view` per route and custom events firing without PII payloads.
