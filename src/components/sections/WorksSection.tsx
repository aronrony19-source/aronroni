"use client";

import React from "react";
import { formatWorksCount, portfolioConfig } from "@/config/portfolio";
import { WorksArchiveClient } from "@/components/works/WorksArchiveClient";

export function WorksSection() {
  const countLabel = formatWorksCount(portfolioConfig.projects.length);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="border-b border-grid"
    >
      <div className="grid grid-cols-1 md:grid-cols-[24%_1fr] lg:grid-cols-[20%_1fr]">
        {/* Left Margin Column */}
        <div className="border-b md:border-b-0 md:border-r border-grid px-5 lg:px-6 py-8 md:py-14 flex md:flex-col justify-between items-baseline md:items-start">
          <div className="space-y-1">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
              Section 04
            </span>
            <h2
              id="works-heading"
              className="font-sans-editorial text-sm font-medium tracking-[0.02em] text-[var(--ink-secondary)]"
            >
              Works Archive
            </h2>
          </div>

          <div className="hidden md:block space-y-1">
            <span
              aria-hidden="true"
              className="font-display text-6xl lg:text-8xl leading-none text-[var(--ink-primary)] opacity-85 block"
            >
              04
            </span>
            <span className="font-mono-tech text-xs text-[var(--ink-secondary)] opacity-70 block">
              ({countLabel}) Works
            </span>
          </div>
        </div>

        {/* Archive Canvas */}
        <div>
          <WorksArchiveClient
            projects={portfolioConfig.projects}
            isEmbeddedPreview={true}
          />
        </div>
      </div>
    </section>
  );
}
