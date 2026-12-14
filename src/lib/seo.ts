import type { Metadata } from "next";
import { portfolioConfig } from "@/config/portfolio";
import { absoluteUrl, siteConfig } from "@/config/site";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const shouldNoIndex = noIndex || siteConfig.isPreviewDeployment;

  return {
    title,
    description,
    applicationName: siteConfig.siteName,
    authors: [{ name: portfolioConfig.identity.name, url: siteConfig.siteUrl }],
    creator: portfolioConfig.identity.name,
    publisher: portfolioConfig.identity.name,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: shouldNoIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      url: canonicalUrl,
      siteName: siteConfig.siteName,
      title,
      description,
      locale: siteConfig.locale,
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: [portfolioConfig.identity.name],
          }
        : {}),
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${portfolioConfig.identity.name} — Personal Portfolio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}
