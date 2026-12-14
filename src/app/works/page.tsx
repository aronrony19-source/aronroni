import React from "react";
import type { Metadata } from "next";
import { WorksArchiveClient } from "@/components/works/WorksArchiveClient";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatWorksCount, portfolioConfig } from "@/config/portfolio";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "Aron Roni Projects & Works Archive";
const DESCRIPTION =
  "Museum-style archive of published projects and editorial case studies by Aron Roni.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/works",
});

export default function WorksPage() {
  const countLabel = formatWorksCount(portfolioConfig.projects.length);

  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/works",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "CollectionPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Works", path: "/works" },
          ],
        })}
      />
      <section aria-labelledby="works-page-heading">
        <div className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-grid flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
              Section 04 / Exhibition Catalogue
            </span>
            <h1
              id="works-page-heading"
              className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              Works Archive
            </h1>
          </div>

          <p className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-80">
            Published Entries: ({countLabel})
          </p>
        </div>

        <WorksArchiveClient projects={portfolioConfig.projects} />
      </section>

      <DirectoryPager
        prev={{ label: "My Approach & Vision", href: "/approach", index: "03" }}
        next={{ label: "Contact", href: "/contact", index: "05" }}
      />
    </div>
  );
}
