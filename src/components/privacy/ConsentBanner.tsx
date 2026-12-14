"use client";

import React from "react";
import { useConsent } from "@/context/ConsentContext";
import { TransitionLink } from "@/components/navigation/TransitionLink";

export function ConsentBanner() {
  const { status, acceptAnalytics, rejectAnalytics } = useConsent();

  if (status !== "unset") {
    return null;
  }

  return (
    <aside
      aria-label="Analytics privacy preferences"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-[410px] z-50 border border-grid bg-[var(--bg-paper)] p-4 sm:p-5 text-[var(--ink-secondary)]"
    >
      <div className="flex items-center justify-between border-b border-grid pb-2 mb-3 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
        <span>Privacy & Telemetry</span>
        <TransitionLink
          href="/privacy"
          className="underline underline-offset-4 hover:text-[var(--ink-primary)]"
        >
          Policy
        </TransitionLink>
      </div>

      <p className="font-sans-editorial text-xs leading-[1.55] mb-4">
        Optional analytics help understand site visits and performance without
        selling personal data. Analytics remain off unless you accept.
      </p>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={rejectAnalytics}
          className="border border-grid bg-transparent px-3 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] cursor-pointer transition-colors"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={acceptAnalytics}
          className="border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-3 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--bg-paper)] hover:opacity-90 cursor-pointer transition-opacity"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
