"use client";

import { siteConfig } from "@/config/site";

export type AnalyticsEventName =
  | "project_view"
  | "project_click"
  | "article_view"
  | "github_click"
  | "linkedin_click"
  | "email_click"
  | "theme_change"
  | "navigation_click"
  | "scroll_depth"
  | "external_link_click";

type PrimitiveParam = string | number | boolean;

function isAnalyticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  if (!siteConfig.isProductionRuntime) return false;
  if (navigator.webdriver) return false;

  try {
    return window.localStorage.getItem("aron-roni-analytics-consent") === "granted";
  } catch {
    return false;
  }
}

/**
 * Strips any accidental email-like strings before dispatching telemetry.
 */
function sanitizeParams(
  params?: Record<string, PrimitiveParam>
): Record<string, PrimitiveParam> {
  if (!params) return {};
  const cleaned: Record<string, PrimitiveParam> = {};

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string" && value.includes("@")) {
      continue;
    }
    cleaned[key] = value;
  }

  return cleaned;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, PrimitiveParam>
) {
  if (!isAnalyticsEnabled()) return;

  const safeParams = sanitizeParams(params);
  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  if (siteConfig.analytics.gtmId && Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      ...safeParams,
    });
    return;
  }

  if (siteConfig.analytics.gaMeasurementId && typeof win.gtag === "function") {
    win.gtag("event", eventName, safeParams);
  }
}

export function trackPageView(pathname: string) {
  if (!isAnalyticsEnabled()) return;

  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  const pageLocation = `${siteConfig.siteUrl}${pathname === "/" ? "/" : pathname}`;

  if (siteConfig.analytics.gtmId && Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: "page_view",
      page_path: pathname,
      page_location: pageLocation,
      page_title: document.title,
    });
    return;
  }

  if (siteConfig.analytics.gaMeasurementId && typeof win.gtag === "function") {
    win.gtag("event", "page_view", {
      page_path: pathname,
      page_location: pageLocation,
      page_title: document.title,
    });
  }
}

export function trackSocialClick(label: string, href: string) {
  const lower = label.toLowerCase();
  if (lower === "github") {
    trackEvent("github_click", { destination: "github" });
    return;
  }
  if (lower === "linkedin") {
    trackEvent("linkedin_click", { destination: "linkedin" });
    return;
  }
  if (lower === "email") {
    trackEvent("email_click", { channel: "mailto" });
    return;
  }
  try {
    const url = new URL(href);
    trackEvent("external_link_click", { host: url.hostname });
  } catch {
    trackEvent("external_link_click", { label: lower });
  }
}
