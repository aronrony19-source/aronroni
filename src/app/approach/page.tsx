import React from "react";
import type { Metadata } from "next";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "Aron Roni — Approach, Craft & Technology Vision";
const DESCRIPTION =
  "How Aron Roni approaches curiosity, continuous learning, building, innovation with AI tools, and long-term growth.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/approach",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "WebPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Approach", path: "/approach" },
          ],
        })}
      />
      <div>
        <ApproachSection />
        <VisionSection />
      </div>
      <DirectoryPager
        prev={{ label: "Technical Interests", href: "/skills", index: "02" }}
        next={{ label: "Works Archive", href: "/works", index: "04" }}
      />
    </div>
  );
}
