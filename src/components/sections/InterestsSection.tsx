"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioConfig, type TechnicalInterest } from "@/config/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function InterestMotif({
  motif,
  active,
}: {
  motif: TechnicalInterest["motif"];
  active: boolean;
}) {
  const baseClass = `transition-transform duration-500 ease-out ${
    active ? "scale-110 text-[var(--ink-primary)]" : "text-[var(--ink-secondary)] opacity-55"
  }`;

  switch (motif) {
    case "crosshair":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.1" />
          <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="1" />
          <line x1="1" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "circle":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case "grid":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="1.1" />
          <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1" />
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "diagonal":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="17" cy="17" r="2" fill="currentColor" />
        </svg>
      );
    case "orbit":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2.5" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="18.5" cy="5.5" r="1.6" fill="currentColor" />
        </svg>
      );
  }
}

export function InterestsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal='interest-row']", {
        y: 10,
        duration: 0.5,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { interests } = portfolioConfig;

  return (
    <section
      id="interests"
      ref={sectionRef}
      aria-labelledby="interests-heading"
      className="border-b border-grid"
    >
      <div className="grid grid-cols-1 md:grid-cols-[24%_1fr] lg:grid-cols-[20%_1fr]">
        {/* Left Margin Column */}
        <div className="border-b md:border-b-0 md:border-r border-grid px-5 lg:px-6 py-8 md:py-14 flex md:flex-col justify-between items-baseline md:items-start">
          <div className="space-y-1">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
              Section {interests.sectionIndex}
            </span>
            <h1
              id="interests-heading"
              className="font-sans-editorial text-sm font-medium tracking-[0.02em] text-[var(--ink-secondary)]"
            >
              {interests.sectionLabel}
            </h1>
          </div>

          <div className="hidden md:block space-y-2">
            <span
              aria-hidden="true"
              className="font-display text-6xl lg:text-8xl leading-none text-[var(--ink-primary)] opacity-85 block"
            >
              {interests.sectionIndex}
            </span>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--ink-secondary)] opacity-60">
              Hover or focus index to inspect
            </p>
          </div>
        </div>

        {/* Right Experimental Typographic Index */}
        <div className="divide-y divide-[var(--grid-line)]">
          {interests.items.map((item) => {
            const isActive = activeIndex === item.index;

            return (
              <div
                key={item.index}
                data-reveal="interest-row"
                className="group relative"
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(item.index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(item.index)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === item.index ? null : item.index
                    )
                  }
                  aria-expanded={isActive}
                  className={`w-full text-left bg-transparent border-0 px-5 sm:px-8 lg:px-12 py-7 sm:py-9 cursor-pointer transition-colors duration-250 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-4 lg:gap-10 ${
                    isActive
                      ? "bg-[var(--bg-paper-elevated)]/70"
                      : "hover:bg-[var(--bg-paper-elevated)]/50"
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono-tech text-xs sm:text-sm tracking-[0.08em] text-[var(--ink-secondary)] opacity-75 shrink-0">
                      {item.index} /
                    </span>
                    <span
                      className={`font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-[-0.02em] transition-transform duration-300 ${
                        isActive
                          ? "translate-x-2 text-[var(--ink-secondary)]"
                          : "text-[var(--ink-primary)] group-hover:translate-x-1.5"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Description Reveal Beside Item + Subtle Geometric Graphic */}
                  <div className="flex items-center justify-between gap-6 pl-9 sm:pl-12 lg:pl-0">
                    <p
                      className={`font-sans-editorial text-sm leading-relaxed text-[var(--ink-secondary)] transition-all duration-300 ${
                        isActive
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 lg:opacity-0 translate-y-1 max-h-0 overflow-hidden lg:max-h-none"
                      }`}
                    >
                      {item.description}
                    </p>
                    <div className="shrink-0 ml-auto">
                      <InterestMotif motif={item.motif} active={isActive} />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
