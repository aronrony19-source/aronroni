import React from "react";
import type { Metadata } from "next";
import { HeroCanvas } from "@/components/hero/HeroCanvas";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { buildHomeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  path: "/",
  type: "profile",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <HeroCanvas />
    </>
  );
}
