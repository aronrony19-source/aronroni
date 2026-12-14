# Google Search Console & Bing Webmaster Setup Guide

**Production Property URL:** `https://aronroni.vercel.app`  
**Sitemap URL:** `https://aronroni.vercel.app/sitemap.xml`  
**Robots URL:** `https://aronroni.vercel.app/robots.txt`

> Note: Google Search Console and Bing Webmaster Tools are external accounts that require manual verification after deployment. Do not mark them as verified until ownership checks succeed in their dashboards.

---

## 1. Create a Google Search Console Property

1. Sign in to [Google Search Console](https://search.google.com/search-console/).
2. Click **Add Property**.
3. Select **URL prefix** and enter:
   `https://aronroni.vercel.app`
   *(Use URL-prefix verification for `vercel.app` subdomains unless you control apex DNS for a custom domain.)*

---

## 2. Verify Ownership

### Option A — HTML Meta Tag (Already Wired in Code)
1. In Search Console, choose **HTML tag** verification.
2. Copy only the `content` token (not the full `<meta>` tag).
3. In Vercel → **Project Settings → Environment Variables**, add:
   - Key: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
   - Value: `<your-google-verification-token>`
   - Environment: **Production**
4. Redeploy `https://aronroni.vercel.app`, confirm `<meta name="google-site-verification" content="..." />` appears in page source, and click **Verify** in Search Console.

### Option B — DNS Verification (When Using a Custom Domain)
1. If you later attach a custom domain (e.g., `aronroni.dev`), choose **Domain** property in Search Console.
2. Copy the `google-site-verification=...` TXT record.
3. Add the TXT record at your DNS registrar / Vercel DNS and click **Verify**.

---

## 3. Submit the XML Sitemap

1. In Search Console left sidebar, open **Indexing → Sitemaps**.
2. Under **Add a new sitemap**, enter `sitemap.xml` (resolves to `https://aronroni.vercel.app/sitemap.xml`).
3. Click **Submit** and confirm status shows **Success**.

---

## 4. Inspect Homepage URL & Request Indexing

1. Paste `https://aronroni.vercel.app/` into the top **URL Inspection** bar.
2. Click **Test Live URL** to confirm Googlebot can fetch HTML, canonical tag, mobile layout, and structured data.
3. Click **Request Indexing** for:
   - `https://aronroni.vercel.app/`
   - `https://aronroni.vercel.app/profile`
   - `https://aronroni.vercel.app/skills`
   - `https://aronroni.vercel.app/approach`
   - `https://aronroni.vercel.app/works`
   - `https://aronroni.vercel.app/contact`

---

## 5. Monitor Indexing, Branded Queries & Core Web Vitals

- **Indexing → Pages:** Check for excluded or crawl-error URLs weekly.
- **Performance → Search results:** Filter queries containing `aron roni` to monitor impressions, clicks, CTR, and average position for branded searches.
- **Experience → Core Web Vitals:** Monitor field LCP, INP, and CLS once sufficient real-user Chrome UX traffic accumulates.

---

## 6. Bing Webmaster Tools & IndexNow

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. You can import your verified Google Search Console property directly or verify via HTML meta tag (`msvalidate.01`):
   - Set `NEXT_PUBLIC_BING_VERIFICATION=<your-bing-token>` in Vercel Production environment variables and redeploy.
3. Submit `https://aronroni.vercel.app/sitemap.xml` under **Sitemaps**.
4. *(Optional)* Only notify Bing/IndexNow endpoints when publishing substantial new pages (`/works/...` or `/journal/...`). Do not use Google's Indexing API for ordinary portfolio pages.
