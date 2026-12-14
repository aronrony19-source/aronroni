import React from "react";
import type { Metadata } from "next";
import { InterestsSection } from "@/components/sections/InterestsSection";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "Aron Roni — Programming, Python, C++, Data Analytics & AI";
const DESCRIPTION =
  "Technical interests index of Aron Roni: C++, Python, data analysis, structured problem-solving, and artificial intelligence.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/skills",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "WebPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Skills", path: "/skills" },
          ],
        })}
      />
      <InterestsSection />
      <DirectoryPager
        prev={{ label: "Profile", href: "/profile", index: "01" }}
        next={{ label: "My Approach & Vision", href: "/approach", index: "03" }}
      />
    </div>
  );
}
