const PRODUCTION_SITE_URL = "https://aronroni.vercel.app";

function normalizeSiteUrl(raw?: string): string {
  const candidate = raw?.trim();
  if (!candidate) return PRODUCTION_SITE_URL;
  return candidate.replace(/\/+$/, "");
}

export const siteConfig = {
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  siteName: "Aron Roni",
  defaultTitle: "Aron Roni | Portfolio, Programming & Data Analytics",
  defaultDescription:
    "Explore the official portfolio of Aron Roni, a technology enthusiast interested in C++, Python, data analytics, artificial intelligence, problem-solving and building meaningful digital solutions.",
  locale: "en_US",
  themeColor: "#A86B2D",
  isPreviewDeployment:
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development",
  isProductionRuntime:
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL_ENV !== "preview",
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || "",
  },
  verification: {
    googleSiteVerification:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "",
    bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim() || "",
  },
} as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") {
    return `${siteConfig.siteUrl}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.siteUrl}${normalized}`;
}
