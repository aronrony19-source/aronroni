"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { formatWorksCount, portfolioConfig } from "@/config/portfolio";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { trackEvent } from "@/lib/analytics";

const NAV_ITEMS = [
  { label: "Profile", href: "/profile", index: "01" },
  { label: "Skills", href: "/skills", index: "02" },
  { label: "Approach", href: "/approach", index: "03" },
  { label: "Contact", href: "/contact", index: "05" },
];

export function HeaderGrid() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const worksCount = formatWorksCount(portfolioConfig.projects.length);

  return (
    <header className="relative shrink-0 border-b border-grid bg-[var(--bg-paper)]">
      {/* Desktop & Tablet Header Grid */}
      <div className="hidden md:grid md:grid-cols-[24%_102px_1fr_114px] lg:grid-cols-[20%_112px_1fr_124px] min-h-[72px]">
        {/* Cell 1: Diagonal Printed Pattern */}
        <div
          className="editorial-diagonal-stripes border-r border-grid"
          aria-hidden="true"
        />

        {/* Cell 2: Home Control with Bullseye Registration Icon */}
        <TransitionLink
          href="/"
          aria-label="Home — Aron Roni portfolio exhibition"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={() => trackEvent("navigation_click", { target: "/" })}
          className={`group flex flex-col items-center justify-center gap-1.5 border-r border-grid px-3 py-2.5 text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-paper-elevated)] ${
            pathname === "/"
              ? "bg-[var(--bg-paper-elevated)]/65 font-medium"
              : ""
          }`}
        >
          <span className="font-sans-editorial text-xs tracking-[0.02em]">
            Home
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[var(--ink-primary)] transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="3.2" />
            <circle cx="8" cy="8" r="1.4" fill="var(--bg-paper)" />
          </svg>
        </TransitionLink>

        {/* Cell 3: Directory Navigation Strip */}
        <nav
          aria-label="Primary exhibition navigation"
          className="flex items-center justify-around border-r border-grid px-4 lg:px-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() =>
                  trackEvent("navigation_click", { target: item.href })
                }
                className={`group relative py-2 font-sans-editorial text-[13px] tracking-[0.02em] transition-colors ${
                  isActive
                    ? "text-[var(--ink-primary)] font-medium"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-1 left-0 h-px bg-[var(--ink-primary)] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                  aria-hidden="true"
                />
              </TransitionLink>
            );
          })}
        </nav>

        {/* Cell 4: Works Archive Counter */}
        <TransitionLink
          href="/works"
          aria-label={`Works index (${portfolioConfig.projects.length} published projects)`}
          aria-current={pathname.startsWith("/works") ? "page" : undefined}
          onClick={() => trackEvent("navigation_click", { target: "/works" })}
          className={`group flex flex-col items-center justify-center gap-1 px-3 py-2 text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-paper-elevated)] ${
            pathname.startsWith("/works")
              ? "bg-[var(--bg-paper-elevated)]/65 font-medium"
              : ""
          }`}
        >
          <span className="font-sans-editorial text-xs tracking-[0.02em]">
            Works
          </span>
          {/* 3x3 Minimal Geometric Matrix */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className="text-[var(--ink-secondary)] transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="3" cy="3" r="1.3" />
            <circle cx="8" cy="3" r="1.3" />
            <circle cx="13" cy="3" r="1.3" />
            <circle cx="3" cy="8" r="1.3" />
            <circle cx="8" cy="8" r="1.3" />
            <circle cx="13" cy="8" r="1.3" />
            <circle cx="3" cy="13" r="1.3" />
            <circle cx="8" cy="13" r="1.3" />
            <circle cx="13" cy="13" r="1.3" />
          </svg>
          <span className="font-mono-tech text-[11px] tracking-[0.06em]">
            ({worksCount})
          </span>
        </TransitionLink>
      </div>

      {/* Mobile Compact Header Grid */}
      <div className="md:hidden">
        <div className="grid grid-cols-[52px_1fr_84px_76px] min-h-[54px]">
          <div
            className="editorial-diagonal-stripes border-r border-grid"
            aria-hidden="true"
          />
          <TransitionLink
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname === "/" ? "page" : undefined}
            className={`flex items-center gap-2 border-r border-grid px-3 text-xs font-sans-editorial text-[var(--ink-secondary)] ${
              pathname === "/" ? "bg-[var(--bg-paper-elevated)]/55 font-medium" : ""
            }`}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[var(--ink-primary)] shrink-0"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="3" />
            </svg>
            <span>Home</span>
          </TransitionLink>
          <TransitionLink
            href="/works"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={pathname.startsWith("/works") ? "page" : undefined}
            className={`flex items-center justify-center gap-1 border-r border-grid px-2 font-mono-tech text-[11px] text-[var(--ink-secondary)] ${
              pathname.startsWith("/works")
                ? "bg-[var(--bg-paper-elevated)]/55 font-medium"
                : ""
            }`}
          >
            <span>Works</span>
            <span>({worksCount})</span>
          </TransitionLink>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-editorial-nav"
            className="flex items-center justify-center bg-transparent border-0 px-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--ink-secondary)] cursor-pointer"
          >
            {mobileMenuOpen ? "Close" : "Index"}
          </button>
        </div>

        {/* Mobile Editorial Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-editorial-nav"
            aria-label="Mobile navigation"
            className="border-t border-grid bg-[var(--bg-paper)] divide-y divide-[var(--grid-line)]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between px-4 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] font-medium"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)]"
                  }`}
                >
                  <span className="font-sans-editorial">{item.label}</span>
                  <span className="font-mono-tech text-xs opacity-60">
                    {item.index}
                  </span>
                </TransitionLink>
              );
            })}
            <TransitionLink
              href="/works"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={pathname.startsWith("/works") ? "page" : undefined}
              className={`flex items-center justify-between px-4 py-3 text-sm transition-colors ${
                pathname.startsWith("/works")
                  ? "bg-[var(--bg-paper-elevated)] text-[var(--ink-primary)] font-medium"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-paper-elevated)]"
              }`}
            >
              <span className="font-sans-editorial">Works Archive</span>
              <span className="font-mono-tech text-xs opacity-60">
                04 ({worksCount})
              </span>
            </TransitionLink>
          </nav>
        )}
      </div>
    </header>
  );
}
