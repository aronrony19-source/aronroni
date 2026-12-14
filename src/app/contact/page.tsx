import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "Contact Aron Roni | GitHub, LinkedIn & Email";
const DESCRIPTION =
  "Connect with Aron Roni via email, GitHub, or LinkedIn for programming, data analytics, and AI collaborations.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/contact",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "ContactPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ],
        })}
      />
      <ContactSection />
      <DirectoryPager
        prev={{ label: "Works Archive", href: "/works", index: "04" }}
        next={{ label: "Exhibition Home", href: "/", index: "00" }}
      />
    </div>
  );
}
