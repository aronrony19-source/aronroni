"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import type { ProjectCaseStudy } from "@/config/portfolio";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { trackEvent } from "@/lib/analytics";

export function CaseStudyView({ project }: { project: ProjectCaseStudy }) {
  useEffect(() => {
    trackEvent("project_view", {
      project_slug: project.slug,
      project_category: project.category,
    });
  }, [project.slug, project.category]);

  return (
    <article aria-labelledby="case-study-title">
      {/* Top Breadcrumb Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-grid px-5 sm:px-8 lg:px-12 py-4 font-mono-tech text-xs text-[var(--ink-secondary)]">
        <TransitionLink
          href="/works"
          className="hover:text-[var(--ink-primary)] transition-colors"
        >
          ← Back to Works Catalogue
        </TransitionLink>
        <span>
          INDEX {project.index} / {project.year}
        </span>
      </div>

      {/* Case Study Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] border-b border-grid">
        <div className="px-5 sm:px-8 lg:px-12 py-12 lg:py-16 border-b lg:border-b-0 lg:border-r border-grid space-y-6">
          <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
            {project.category}
          </span>
          <h1
            id="case-study-title"
            className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] text-[var(--ink-primary)]"
          >
            {project.title}
          </h1>
          <p className="font-sans-editorial text-base sm:text-lg leading-[1.65] text-[var(--ink-secondary)] max-w-2xl">
            {project.summary}
          </p>
        </div>

        <aside className="px-5 sm:px-8 py-10 lg:py-16 flex flex-col justify-between gap-8 bg-[var(--bg-paper-elevated)]/30">
          <dl className="space-y-5 font-mono-tech text-xs">
            <div className="border-b border-grid pb-3">
              <dt className="uppercase tracking-[0.12em] opacity-60 mb-1">
                Catalogue No.
              </dt>
              <dd className="text-[var(--ink-secondary)]">{project.index}</dd>
            </div>
            <div className="border-b border-grid pb-3">
              <dt className="uppercase tracking-[0.12em] opacity-60 mb-1">
                Year
              </dt>
              <dd className="text-[var(--ink-secondary)]">{project.year}</dd>
            </div>
            <div className="border-b border-grid pb-3">
              <dt className="uppercase tracking-[0.12em] opacity-60 mb-1">
                Technologies
              </dt>
              <dd className="text-[var(--ink-secondary)]">
                {project.technologies.join(", ")}
              </dd>
            </div>
          </dl>

          {(project.liveUrl || project.repositoryUrl) && (
            <div className="flex flex-wrap gap-5 font-sans-editorial text-sm">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("external_link_click", {
                      project_slug: project.slug,
                      link_type: "live",
                    })
                  }
                  className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] underline underline-offset-4"
                >
                  Live Exhibition ↗
                </a>
              )}
              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("external_link_click", {
                      project_slug: project.slug,
                      link_type: "repository",
                    })
                  }
                  className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] underline underline-offset-4"
                >
                  Source Repository ↗
                </a>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* Authentic Preview Plate */}
      {project.previewImage && (
        <div className="border-b border-grid p-5 sm:p-8 lg:p-12 bg-[var(--bg-paper-elevated)]/25">
          <div className="border border-grid overflow-hidden">
            <Image
              src={project.previewImage}
              alt={project.previewAlt ?? `${project.title} authentic preview`}
              width={1400}
              height={875}
              sizes="(max-width: 1024px) 100vw, 1200px"
              priority
              className="w-full max-h-[680px] object-cover"
            />
          </div>
        </div>
      )}

      {/* Editorial Four-Part Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[var(--grid-line)]">
        {[
          { num: "01", label: "Context", text: project.details.context },
          { num: "02", label: "Exploration", text: project.details.exploration },
          { num: "03", label: "Architecture", text: project.details.architecture },
          { num: "04", label: "Outcome", text: project.details.outcome },
        ].map((block) => (
          <section
            key={block.num}
            className="bg-[var(--bg-paper)] p-6 sm:p-10 space-y-4"
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
              {block.num} / {block.label}
            </span>
            <p className="font-sans-editorial text-sm sm:text-base leading-[1.7] text-[var(--ink-secondary)]">
              {block.text}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
