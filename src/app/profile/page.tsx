import React from "react";
import type { Metadata } from "next";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "About Aron Roni | Profile, Background & Interests";
const DESCRIPTION =
  "Learn about Aron Roni — a mind driven by curiosity exploring C++, Python, data analytics, problem-solving, and practical artificial intelligence.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/profile",
  type: "profile",
});

export default function ProfilePage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/profile",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "AboutPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Profile", path: "/profile" },
          ],
        })}
      />
      <ProfileSection />
      <DirectoryPager
        prev={{ label: "Exhibition Home", href: "/", index: "00" }}
        next={{ label: "Technical Interests", href: "/skills", index: "02" }}
      />
    </div>
  );
}
