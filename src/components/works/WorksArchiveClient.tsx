"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  formatWorksCount,
  portfolioConfig,
  type ProjectCaseStudy,
} from "@/config/portfolio";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { trackEvent } from "@/lib/analytics";

type ViewMode = "list" | "grid";

interface WorksArchiveClientProps {
  projects: ProjectCaseStudy[];
  isEmbeddedPreview?: boolean;
}

export function WorksArchiveClient({
  projects,
  isEmbeddedPreview = false,
}: WorksArchiveClientProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const countLabel = formatWorksCount(projects.length);

  return (
    <div className="w-full">
      {/* Catalogue Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-grid px-5 sm:px-8 lg:px-12 py-4 bg-[var(--bg-paper)]">
        <div className="flex items-center gap-3 font-mono-tech text-xs text-[var(--ink-secondary)]">
          <span className="uppercase tracking-[0.12em]">Catalogue Index</span>
          <span className="opacity-45" aria-hidden="true">
            /
          </span>
          <span>({countLabel}) Published</span>
        </div>

        <div className="flex items-center gap-4">
          {/* List / Grid View Switcher */}
          <div
            role="group"
            aria-label="Catalogue view mode"
            className="inline-flex border border-grid"
          >
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] border-0 border-r border-grid cursor-pointer transition-colors ${
                viewMode === "list"
                  ? "bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                  : "bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)]"
              }`}
            >
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] border-0 cursor-pointer transition-colors ${
                viewMode === "grid"
                  ? "bg-[var(--ink-primary)] text-[var(--bg-paper)]"
                  : "bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)]"
              }`}
            >
              Grid
            </button>
          </div>

          {isEmbeddedPreview && (
            <TransitionLink
              href="/works"
              className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] underline underline-offset-4"
            >
              Open Full Catalogue ↗
            </TransitionLink>
          )}
        </div>
      </div>

      {/* Honest Empty State when Aron has not yet published projects */}
      {projects.length === 0 ? (
        <div className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 border border-grid p-6 sm:p-10 bg-[var(--bg-paper-elevated)]/35">
            <div className="space-y-5">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75">
                <span>Index ({countLabel})</span>
                <span aria-hidden="true">—</span>
                <span>Catalogue Empty</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-[var(--ink-primary)]">
                No published projects in the archive yet.
              </h3>

              <p className="font-sans-editorial text-sm sm:text-base leading-[1.65] text-[var(--ink-secondary)] max-w-xl">
                This museum-style index displays only authentic, verified works
                created by {portfolioConfig.identity.name}. Placeholder case
                studies and fabricated metrics are intentionally omitted.
              </p>
            </div>

            <div className="border-t lg:border-t-0 lg:border-l border-grid pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
                  Archival Status
                </span>
                <p className="font-mono-tech text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Active exploration in C++, Python, data analysis, and
                  practical AI tooling is underway. Real works added to{" "}
                  <code className="underline">src/config/portfolio.ts</code>{" "}
                  automatically populate this {viewMode} index and generate
                  dedicated case-study spreads.
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-grid font-mono-tech text-[11px] text-[var(--ink-secondary)] opacity-75">
                <span>VIEW: {viewMode.toUpperCase()}</span>
                <span>COUNT: ({countLabel})</span>
              </div>
            </div>
          </div>
        </div>
      ) : viewMode === "list" ? (
        /* Museum Catalogue List View */
        <div className="divide-y divide-[var(--grid-line)]">
          {/* Column Header */}
          <div className="hidden lg:grid lg:grid-cols-[80px_1.4fr_1fr_1fr_90px_110px] gap-4 px-12 py-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-65">
            <span>No.</span>
            <span>Title</span>
            <span>Category</span>
            <span>Technology</span>
            <span>Year</span>
            <span className="text-right">Case Study</span>
          </div>

          {projects.map((project) => (
            <TransitionLink
              key={project.slug}
              href={`/works/${project.slug}`}
              onClick={() =>
                trackEvent("project_click", {
                  project_slug: project.slug,
                  view_mode: "list",
                })
              }
              className="group grid grid-cols-1 lg:grid-cols-[80px_1.4fr_1fr_1fr_90px_110px] gap-3 lg:gap-4 items-baseline px-5 sm:px-8 lg:px-12 py-6 sm:py-7 transition-colors hover:bg-[var(--bg-paper-elevated)]/65"
            >
              <span className="font-mono-tech text-xs tracking-[0.1em] text-[var(--ink-secondary)] opacity-75">
                {project.index} /
              </span>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink-primary)] group-hover:text-[var(--ink-secondary)] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 font-sans-editorial text-xs text-[var(--ink-secondary)] opacity-80 lg:hidden">
                  {project.summary}
                </p>
              </div>

              <span className="font-sans-editorial text-sm text-[var(--ink-secondary)]">
                {project.category}
              </span>

              <span className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-85">
                {project.technologies.join(" · ")}
              </span>

              <span className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                {project.year}
              </span>

              <span className="font-mono-tech text-xs text-[var(--ink-secondary)] lg:text-right group-hover:translate-x-1 transition-transform">
                Inspect →
              </span>
            </TransitionLink>
          ))}
        </div>
      ) : (
        /* Museum Catalogue Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[var(--grid-line)]">
          {projects.map((project) => (
            <TransitionLink
              key={project.slug}
              href={`/works/${project.slug}`}
              onClick={() =>
                trackEvent("project_click", {
                  project_slug: project.slug,
                  view_mode: "grid",
                })
              }
              className="group bg-[var(--bg-paper)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 transition-colors hover:bg-[var(--bg-paper-elevated)]/60"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-secondary)] opacity-75">
                  <span>{project.index} / {project.category}</span>
                  <span>{project.year}</span>
                </div>

                {/* Authentic Project Preview or Honest Typographic Plate */}
                {project.previewImage ? (
                  <div className="border border-grid overflow-hidden bg-[var(--bg-paper-elevated)]">
                    <Image
                      src={project.previewImage}
                      alt={project.previewAlt ?? `${project.title} preview by Aron Roni`}
                      width={1200}
                      height={750}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="border border-grid aspect-[16/10] p-5 flex flex-col justify-between bg-[var(--bg-paper-elevated)]/40">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-60">
                      Specimen {project.index}
                    </span>
                    <span className="font-display italic text-3xl text-[var(--ink-primary)]">
                      {project.title}
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="font-display text-3xl text-[var(--ink-primary)] group-hover:text-[var(--ink-secondary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans-editorial text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-grid flex items-center justify-between font-mono-tech text-xs text-[var(--ink-secondary)]">
                <span>{project.technologies.join(" · ")}</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  Open →
                </span>
              </div>
            </TransitionLink>
          ))}
        </div>
      )}
    </div>
  );
}
