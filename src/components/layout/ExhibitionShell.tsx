"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { TopMetadataStrip } from "@/components/layout/TopMetadataStrip";
import { HeaderGrid } from "@/components/layout/HeaderGrid";
import { usePageTransition } from "@/context/TransitionContext";

export function ExhibitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isTransitioning } = usePageTransition();
  const isHome = pathname === "/";

  return (
    <div className="min-h-screen bg-[var(--bg-paper)] px-2.5 sm:px-5 lg:px-6 pt-2 pb-5">
      <div className="mx-auto max-w-[1600px]">
        <TopMetadataStrip />
        <main
          className={`relative border border-grid bg-[var(--bg-paper)] flex flex-col ${
            isHome
              ? "md:h-[calc(100svh-56px)] md:min-h-[620px] md:max-h-[960px]"
              : "min-h-[calc(100svh-56px)]"
          }`}
        >
          <HeaderGrid />
          {/* Subtle hairline transition progress bar */}
          <div
            aria-hidden="true"
            className={`h-[1.5px] bg-[var(--ink-primary)] transition-all duration-300 ease-out ${
              isTransitioning ? "w-full opacity-80" : "w-0 opacity-0"
            }`}
          />
          {children}
        </main>
      </div>
    </div>
  );
}
