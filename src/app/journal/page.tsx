import React from "react";
import type { Metadata } from "next";
import { journalArticles } from "@/config/journal";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { DirectoryPager } from "@/components/navigation/DirectoryPager";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { buildPageJsonLd } from "@/lib/structured-data";

const TITLE = "Journal & Technical Notes — Aron Roni";
const DESCRIPTION =
  "Original technical notes, programming reflections, and data analytics experiments written by Aron Roni.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/journal",
});

export default function JournalPage() {
  const countLabel = String(journalArticles.length).padStart(2, "0");

  return (
    <div className="flex-1 flex flex-col justify-between">
      <JsonLd
        data={buildPageJsonLd({
          path: "/journal",
          title: TITLE,
          description: DESCRIPTION,
          pageType: "CollectionPage",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
          ],
        })}
      />

      <section aria-labelledby="journal-heading">
        <div className="px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-grid flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
              Editorial Index / Technical Writing
            </span>
            <h1
              id="journal-heading"
              className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              Journal
            </h1>
          </div>

          <p className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-80">
            Published Notes: ({countLabel})
          </p>
        </div>

        {journalArticles.length === 0 ? (
          <div className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 border border-grid p-6 sm:p-10 bg-[var(--bg-paper-elevated)]/35">
              <div className="space-y-4">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
                  Index ({countLabel}) — Ready for Publishing
                </span>
                <h2 className="font-display text-3xl sm:text-4xl leading-[1.1] text-[var(--ink-primary)]">
                  No published essays yet.
                </h2>
                <p className="font-sans-editorial text-sm sm:text-base leading-[1.65] text-[var(--ink-secondary)] max-w-xl">
                  This journal is reserved strictly for original notes,
                  experiments, and programming essays authored by Aron Roni. No
                  synthetic filler articles are published here.
                </p>
              </div>

              <div className="border-t lg:border-t-0 lg:border-l border-grid pt-6 lg:pt-0 lg:pl-8 space-y-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
                  Editorial Authoring
                </span>
                <p className="font-mono-tech text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Add original articles to{" "}
                  <code className="underline">src/config/journal.ts</code> to
                  publish full editorial pages with Article JSON-LD and
                  automatic sitemap inclusion.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[var(--grid-line)]">
            {journalArticles.map((article) => (
              <TransitionLink
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-[90px_1.5fr_1fr_110px] gap-4 items-baseline px-5 sm:px-8 lg:px-12 py-7 transition-colors hover:bg-[var(--bg-paper-elevated)]/65"
              >
                <span className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-75">
                  {article.index} /
                </span>
                <div className="space-y-1.5">
                  <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] group-hover:text-[var(--ink-secondary)] transition-colors">
                    {article.title}
                  </h2>
                  <p className="font-sans-editorial text-sm text-[var(--ink-secondary)] opacity-85">
                    {article.description}
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-75">
                  {article.category} · {article.readingTime}
                </span>
                <span className="font-mono-tech text-xs text-[var(--ink-secondary)] lg:text-right">
                  {article.publishedAt}
                </span>
              </TransitionLink>
            ))}
          </div>
        )}
      </section>

      <DirectoryPager
        prev={{ label: "Works Archive", href: "/works", index: "04" }}
        next={{ label: "Contact", href: "/contact", index: "05" }}
      />
    </div>
  );
}
