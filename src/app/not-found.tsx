import React from "react";
import { TransitionLink } from "@/components/navigation/TransitionLink";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex-1 flex flex-col justify-between px-5 sm:px-10 lg:px-14 py-14 sm:py-20"
    >
      <div className="space-y-6 max-w-2xl my-auto">
        <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75 block">
          Index 404 / Plate Missing
        </span>

        <h1
          id="not-found-heading"
          className="font-display text-5xl sm:text-7xl leading-[0.95] tracking-[-0.025em] text-[var(--ink-primary)]"
        >
          Page not found.
        </h1>

        <p className="font-sans-editorial text-base leading-[1.65] text-[var(--ink-secondary)]">
          The requested exhibition route does not exist in Aron Roni&apos;s
          portfolio archive. Return to the main exhibition or browse the index
          above.
        </p>

        <div className="pt-2">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-2 border border-grid px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--ink-secondary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-paper)] transition-colors"
          >
            <span>Return to Home Exhibition</span>
            <span aria-hidden="true">→</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
