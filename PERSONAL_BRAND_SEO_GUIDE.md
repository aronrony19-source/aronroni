# Personal Brand & Off-Page SEO Guide — Aron Roni

**Primary Brand Entity:** `Aron Roni`  
**Canonical Portfolio URL:** `https://aronroni.vercel.app`

---

## 1. Name & Entity Consistency Across the Web

Search engines build entity confidence by matching consistent identity attributes across authoritative public profiles (`Person.sameAs`). Always use the exact spelling **"Aron Roni"** and link back to `https://aronroni.vercel.app`:

- **GitHub (`https://github.com/aronroni`):**
  - Display Name: `Aron Roni`
  - Website field: `https://aronroni.vercel.app`
  - Create a profile repository (`aronroni/aronroni`) with a concise README summarizing your focus on C++, Python, data analysis, and artificial intelligence, linking to `https://aronroni.vercel.app`.
- **LinkedIn (`https://linkedin.com/in/aronroni`):**
  - Full Name: `Aron Roni`
  - Headline: concise factual description (e.g., `Exploring C++, Python, Data Analysis & Artificial Intelligence`)
  - Contact / Featured Website link: `https://aronroni.vercel.app`

> **Important:** Verify both social URLs in `src/config/portfolio.ts` match your actual live handles before requesting Google indexing.

---

## 2. Publish Genuine Projects & Technical Writing

Empty or thin portfolios compete poorly against established namesakes. Build real entity authority by publishing authentic work:

### Real Projects (`/works`)
- Add real repositories and live demos to `portfolioConfig.projects` in `src/config/portfolio.ts`.
- Provide honest context, technical architecture (C++, Python, data pipelines, AI workflows), and real screenshots in `public/images/`.

### Technical Journal (`/journal`)
Add original, experience-backed technical notes in `src/config/journal.ts`. Strong starter topics grounded in your interests:
1. *My Journey into Programming*
2. *What I Am Learning About Python*
3. *Exploring C++ and Problem-Solving*
4. *Understanding Data Through Visualization*
5. *How AI Tools Support My Learning*
6. *Turning Programming Concepts into Projects*

---

## 3. Ethical Authority & Backlink Building

- Share published projects and articles thoughtfully in genuine developer communities (e.g., GitHub READMEs, technical forums, university/hackathon showcases, Dev.to or Hashnode cross-links with canonical URL pointing back to `https://aronroni.vercel.app/journal/...`).
- **Never** purchase backlinks, participate in link exchanges/farms, or generate mass AI filler articles.

---

## 4. Custom Exact-Name Domain Considerations

While `https://aronroni.vercel.app` is configured as the official production domain today, acquiring an exact-match domain later can further strengthen long-term personal brand ownership:
- `aronroni.com`
- `aronroni.dev`
- `aronroni.in`
- `aronroni.me`

Check availability at a reputable registrar before purchasing. If you transition to a custom domain later, update `NEXT_PUBLIC_SITE_URL` and configure `301` permanent redirects from `aronroni.vercel.app` to the new domain in Vercel.
