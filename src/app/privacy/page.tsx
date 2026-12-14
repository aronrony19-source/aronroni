import React from "react";
import type { Metadata } from "next";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { PrivacyPreferencesClient } from "@/components/privacy/PrivacyPreferencesClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "Privacy & Telemetry Preferences — Aron Roni";
const DESCRIPTION =
  "Privacy notice, cookie details, and analytics consent controls for aronroni.vercel.app.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/privacy",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "WebPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Privacy", path: "/privacy" },
          ],
        })}
      />

      <section aria-labelledby="privacy-heading" className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-10 max-w-4xl">
        <div className="space-y-3 border-b border-grid pb-6">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
            Telemetry & Data Governance
          </span>
          <h1
            id="privacy-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.98] text-[var(--ink-primary)]"
          >
            Privacy & Cookies
          </h1>
        </div>

        <PrivacyPreferencesClient />

        <div className="space-y-8 font-sans-editorial text-sm sm:text-base leading-[1.7] text-[var(--ink-secondary)]">
          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">
              1. Local Storage Preferences
            </h2>
            <p>
              This portfolio stores your selected colour theme
              (<code>aron-roni-portfolio-theme</code>), appearance mode
              (<code>aron-roni-portfolio-mode</code>), and analytics consent
              choice (<code>aron-roni-analytics-consent</code>) locally in your
              browser so your preferences persist between visits.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">
              2. Optional Analytics & Performance Telemetry
            </h2>
            <p>
              Only when you explicitly accept analytics on the production site
              (<code>https://aronroni.vercel.app</code>) may optional Google
              Analytics 4, Google Tag Manager, or Microsoft Clarity scripts
              activate to measure aggregate traffic, page views, scroll depth,
              and interaction patterns. Personal email addresses or private
              inputs are never transmitted to analytics.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-[var(--ink-primary)]">
              3. Hosting Telemetry
            </h2>
            <p>
              Essential infrastructure hosting, Core Web Vitals measurement
              (Vercel Speed Insights), and cookieless aggregate page metrics
              (Vercel Web Analytics) operate on the production deployment to
              ensure performance and reliability.
            </p>
          </div>
        </div>
      </section>

      <DirectoryPager
        prev={{ label: "Exhibition Home", href: "/", index: "00" }}
        next={{ label: "Contact", href: "/contact", index: "05" }}
      />
    </div>
  );
}
