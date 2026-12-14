"use client";

import React, { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/config/site";
import { useConsent } from "@/context/ConsentContext";
import { trackEvent, trackPageView } from "@/lib/analytics";

export function AnalyticsScripts() {
  const pathname = usePathname();
  const { hasAnalyticsConsent } = useConsent();
  const lastTrackedPathRef = useRef<string | null>(null);
  const scrollMilestonesRef = useRef<Set<number>>(new Set());

  const isProd = siteConfig.isProductionRuntime;
  const gtmId = siteConfig.analytics.gtmId;
  const gaId = siteConfig.analytics.gaMeasurementId;
  const clarityId = siteConfig.analytics.clarityId;

  // Prevent duplicate GA4 tracking when both GTM and direct GA4 IDs exist
  const useGtm = Boolean(isProd && hasAnalyticsConsent && gtmId);
  const useDirectGa4 = Boolean(isProd && hasAnalyticsConsent && !gtmId && gaId);
  const useClarity = Boolean(isProd && hasAnalyticsConsent && clarityId);

  // Deduplicated route page_view tracking
  useEffect(() => {
    if (!isProd || !hasAnalyticsConsent) return;
    if (lastTrackedPathRef.current === pathname) return;

    lastTrackedPathRef.current = pathname;
    scrollMilestonesRef.current = new Set();

    const timer = window.setTimeout(() => {
      trackPageView(pathname);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [pathname, isProd, hasAnalyticsConsent]);

  // Passive scroll-depth telemetry (25%, 50%, 75%, 90%)
  useEffect(() => {
    if (!isProd || !hasAnalyticsConsent) return;

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 100) return;

      const percent = Math.round((window.scrollY / docHeight) * 100);
      for (const milestone of [25, 50, 75, 90]) {
        if (percent >= milestone && !scrollMilestonesRef.current.has(milestone)) {
          scrollMilestonesRef.current.add(milestone);
          trackEvent("scroll_depth", {
            percent_scrolled: milestone,
            page_path: pathname,
          });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, isProd, hasAnalyticsConsent]);

  return (
    <>
      {/* Google Consent Mode v2 default privacy-protective state */}
      {isProd && (gtmId || gaId) && (
        <Script id="google-consent-default" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('consent', 'default', {
              'analytics_storage': '${hasAnalyticsConsent ? "granted" : "denied"}',
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'wait_for_update': 500
            });
          `}
        </Script>
      )}

      {/* Optional Google Tag Manager (takes precedence over direct GA4) */}
      {useGtm && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      )}

      {/* Direct Google Analytics 4 (only when GTM is absent) */}
      {useDirectGa4 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-config" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                send_page_view: false,
                anonymize_ip: true
              });
            `}
          </Script>
        </>
      )}

      {/* Optional Microsoft Clarity (consent-gated, sensitive areas masked) */}
      {useClarity && (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId}");
          `}
        </Script>
      )}

      {/* Vercel Web Analytics & Speed Insights */}
      <Analytics />
      <SpeedInsights />
    </>
  );
}
