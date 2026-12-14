"use client";

import React from "react";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { trackEvent } from "@/lib/analytics";

interface DirectoryItem {
  label: string;
  href: string;
  index: string;
}

interface DirectoryPagerProps {
  prev?: DirectoryItem;
  next?: DirectoryItem;
}

export function DirectoryPager({ prev, next }: DirectoryPagerProps) {
  return (
    <div className="border-t border-grid bg-[var(--bg-paper)]">
      <nav
        aria-label="Directory pagination"
        className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--grid-line)]"
      >
        <div>
          {prev ? (
            <TransitionLink
              href={prev.href}
              onClick={() =>
                trackEvent("navigation_click", {
                  target: prev.href,
                  source: "pager_prev",
                })
              }
              className="group flex items-center justify-between px-5 sm:px-8 lg:px-10 py-6 transition-colors hover:bg-[var(--bg-paper-elevated)]/60"
            >
              <div className="space-y-1">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-65 block">
                  ← Previous / {prev.index}
                </span>
                <span className="font-display text-2xl text-[var(--ink-primary)] group-hover:text-[var(--ink-secondary)] transition-colors">
                  {prev.label}
                </span>
              </div>
            </TransitionLink>
          ) : (
            <div className="px-5 sm:px-8 lg:px-10 py-6" />
          )}
        </div>

        <div>
          {next ? (
            <TransitionLink
              href={next.href}
              onClick={() =>
                trackEvent("navigation_click", {
                  target: next.href,
                  source: "pager_next",
                })
              }
              className="group flex items-center justify-end text-right px-5 sm:px-8 lg:px-10 py-6 transition-colors hover:bg-[var(--bg-paper-elevated)]/60"
            >
              <div className="space-y-1">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-65 block">
                  Next / {next.index} →
                </span>
                <span className="font-display text-2xl text-[var(--ink-primary)] group-hover:text-[var(--ink-secondary)] transition-colors">
                  {next.label}
                </span>
              </div>
            </TransitionLink>
          ) : (
            <div className="px-5 sm:px-8 lg:px-10 py-6" />
          )}
        </div>
      </nav>

      {/* Secondary Utility Strip: Journal & Privacy */}
      <div className="border-t border-grid px-5 sm:px-8 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)] opacity-75">
        <span>Aron Roni © 2026</span>
        <div className="flex items-center gap-4">
          <TransitionLink
            href="/journal"
            className="hover:text-[var(--ink-primary)] underline underline-offset-4"
          >
            Journal
          </TransitionLink>
          <span className="opacity-40" aria-hidden="true">
            /
          </span>
          <TransitionLink
            href="/privacy"
            className="hover:text-[var(--ink-primary)] underline underline-offset-4"
          >
            Privacy & Telemetry
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
