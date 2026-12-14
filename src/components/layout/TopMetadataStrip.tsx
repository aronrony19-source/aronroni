"use client";

import React, { useEffect, useState } from "react";
import { PORTFOLIO_THEMES, portfolioConfig } from "@/config/portfolio";
import { useTheme } from "@/context/ThemeContext";
import { trackEvent } from "@/lib/analytics";

export function TopMetadataStrip() {
  const { theme, mode, setTheme, toggleMode } = useTheme();
  const [timeString, setTimeString] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTimeString(formatted);
    };

    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const isDark = mode === "dark";

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-2 text-[11px] sm:text-xs text-[var(--ink-secondary)]">
      {/* Left: Portfolio / Aron Roni / Year */}
      <div className="font-mono-tech tracking-[0.04em] lowercase flex items-center gap-2">
        <span>{portfolioConfig.identity.metaPrefix}</span>
        <span className="opacity-45" aria-hidden="true">
          /
        </span>
        <span>{portfolioConfig.identity.year}</span>
      </div>

      {/* Center: Current Local Time */}
      <div
        className="hidden sm:flex items-center gap-2 font-mono-tech tracking-[0.06em]"
        aria-label="Current local time"
      >
        <span className="opacity-65 uppercase text-[10px]">Local Time</span>
        <span>{timeString}</span>
      </div>

      {/* Right: Interactive 5-theme palette switcher + Dark/Light mode toggle */}
      <div className="flex items-center gap-3">
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="Colour theme selector"
        >
          <span className="font-mono-tech text-[11px] tracking-[0.04em] lowercase opacity-85 hidden sm:inline">
            contrasts
          </span>
          <div className="flex items-center gap-1.5">
            {PORTFOLIO_THEMES.map((item) => {
              const isActive = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTheme(item.id);
                    trackEvent("theme_change", { theme_id: item.id });
                  }}
                  aria-label={`Switch theme to ${item.label}`}
                  aria-pressed={isActive}
                  title={item.label}
                  className={`relative h-3.5 w-3.5 border transition-transform duration-200 cursor-pointer ${
                    isActive
                      ? "border-[var(--ink-dark)] scale-110"
                      : "border-[var(--grid-line)] hover:scale-105"
                  }`}
                  style={{ backgroundColor: item.swatchPrimary }}
                >
                  {isActive && (
                    <span
                      className="absolute inset-[2px] border border-[var(--bg-paper)] pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <span className="opacity-35 font-mono-tech" aria-hidden="true">
          /
        </span>

        {/* Editorial Dark / Light Mode Toggle */}
        <button
          type="button"
          onClick={() => {
            const nextMode = isDark ? "light" : "dark";
            toggleMode();
            trackEvent("theme_change", { appearance_mode: nextMode });
          }}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="inline-flex items-center gap-1.5 border border-grid bg-transparent px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors"
        >
          {/* Minimal split-circle editorial polarity icon */}
          <svg
            width="11"
            height="11"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle
              cx="6"
              cy="6"
              r="4.75"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            {isDark ? (
              <path d="M6 1.25A4.75 4.75 0 0 1 6 10.75Z" fill="currentColor" />
            ) : (
              <path d="M6 1.25A4.75 4.75 0 0 0 6 10.75Z" fill="currentColor" />
            )}
          </svg>
          <span>{isDark ? "Light" : "Dark"}</span>
        </button>
      </div>
    </div>
  );
}
