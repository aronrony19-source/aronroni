"use client";

import React from "react";
import { useConsent } from "@/context/ConsentContext";

export function PrivacyPreferencesClient() {
  const { status, hasAnalyticsConsent, acceptAnalytics, rejectAnalytics, resetConsent } =
    useConsent();

  return (
    <div className="border border-grid p-6 sm:p-8 bg-[var(--bg-paper-elevated)]/35 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-grid pb-4">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] opacity-70 block">
            Current Telemetry Preference
          </span>
          <p className="font-display text-2xl text-[var(--ink-primary)] mt-1">
            {status === "unset"
              ? "Not Selected (Analytics Disabled)"
              : hasAnalyticsConsent
              ? "Analytics Accepted"
              : "Analytics Rejected"}
          </p>
        </div>

        <span className="font-mono-tech text-xs uppercase px-2.5 py-1 border border-grid">
          {status}
        </span>
      </div>

      <p className="font-sans-editorial text-sm leading-[1.65] text-[var(--ink-secondary)]">
        By default, optional analytics scripts (Google Analytics 4, Google Tag
        Manager, and Microsoft Clarity) are kept disabled (`analytics_storage:
        denied`). You can change or withdraw your consent at any time below.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={acceptAnalytics}
          className={`border px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] cursor-pointer transition-colors ${
            hasAnalyticsConsent
              ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-paper)]"
              : "border-grid bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)]"
          }`}
        >
          Accept Analytics
        </button>

        <button
          type="button"
          onClick={rejectAnalytics}
          className={`border px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] cursor-pointer transition-colors ${
            status === "denied"
              ? "border-[var(--ink-secondary)] bg-[var(--ink-secondary)] text-[var(--bg-paper)]"
              : "border-grid bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)]"
          }`}
        >
          Reject Analytics
        </button>

        <button
          type="button"
          onClick={resetConsent}
          className="border border-grid bg-transparent px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] cursor-pointer transition-colors"
        >
          Reset Choice
        </button>
      </div>
    </div>
  );
}
