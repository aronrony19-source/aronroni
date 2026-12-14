"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioConfig, type ApproachPrinciple } from "@/config/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function PrincipleCell({ item }: { item: ApproachPrinciple }) {
  switch (item.variant) {
    case "serif-italic":
      return (
        <article
          data-reveal="approach-item"
          className="border-b lg:border-r border-grid p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[240px]"
        >
          <span className="font-mono-tech text-xs tracking-[0.12em] text-[var(--ink-secondary)] opacity-70">
            {item.index} —
          </span>
          <div className="mt-8 space-y-3">
            <h2 className="font-display italic text-4xl sm:text-5xl leading-none text-[var(--ink-primary)]">
              {item.title}
            </h2>
            <p className="font-sans-editorial text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-sm">
              {item.statement}
            </p>
          </div>
        </article>
      );

    case "swiss-mono":
      return (
        <article
          data-reveal="approach-item"
          className="border-b border-grid p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[240px] bg-[var(--bg-paper-elevated)]/35"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs tracking-[0.12em] text-[var(--ink-secondary)]">
              {item.index} —
            </span>
            <span
              className="h-2.5 w-2.5 border border-[var(--ink-primary)]"
              aria-hidden="true"
            />
          </div>
          <div className="mt-8 space-y-3">
            <h2 className="font-mono-tech text-xl sm:text-2xl uppercase tracking-[0.06em] text-[var(--ink-secondary)]">
              {item.title}
            </h2>
            <div className="h-px w-full bg-[var(--grid-line)]" />
            <p className="font-sans-editorial text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {item.statement}
            </p>
          </div>
        </article>
      );

    case "brutalist-sans":
      return (
        <article
          data-reveal="approach-item"
          className="border-b lg:border-r border-grid p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[240px]"
        >
          <div className="flex items-baseline justify-between">
            <span className="font-mono-tech text-xs tracking-[0.12em] text-[var(--ink-secondary)] opacity-70">
              {item.index} —
            </span>
            <span
              className="font-display text-4xl leading-none text-[var(--ink-primary)] opacity-25 select-none"
              aria-hidden="true"
            >
              03
            </span>
          </div>
          <div className="mt-8 space-y-3">
            <h2 className="font-sans-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)]">
              {item.title}
            </h2>
            <p className="font-sans-editorial text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {item.statement}
            </p>
          </div>
        </article>
      );

    case "editorial-split":
      return (
        <article
          data-reveal="approach-item"
          className="border-b border-grid p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[240px]"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.12em] text-[var(--ink-secondary)] opacity-70">
              {item.index} —
            </span>
            <div className="h-px flex-1 bg-[var(--grid-line)] opacity-60" />
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-[0.8fr_1.2fr] gap-4 items-baseline">
            <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink-primary)]">
              {item.title}
            </h2>
            <p className="font-sans-editorial text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {item.statement}
            </p>
          </div>
        </article>
      );

    case "framed-display":
      return (
        <article
          data-reveal="approach-item"
          className="lg:col-span-2 p-6 sm:p-10 lg:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6 bg-[var(--bg-paper-elevated)]/45"
        >
          <div className="space-y-3">
            <span className="font-mono-tech text-xs tracking-[0.12em] text-[var(--ink-secondary)] opacity-75 block">
              {item.index} — PRINCIPLE FIVE
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.025em] text-[var(--ink-primary)]">
              {item.title}
            </h2>
          </div>
          <p className="font-display italic text-lg sm:text-xl leading-relaxed text-[var(--ink-secondary)] max-w-md md:text-right">
            {item.statement}
          </p>
        </article>
      );
  }
}

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal='approach-item']", {
        y: 12,
        duration: 0.5,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { approach } = portfolioConfig;

  return (
    <section
      id="approach"
      ref={sectionRef}
      aria-labelledby="approach-heading"
      className="border-b border-grid"
    >
      <div className="grid grid-cols-1 md:grid-cols-[24%_1fr] lg:grid-cols-[20%_1fr]">
        {/* Left Margin Column */}
        <div className="border-b md:border-b-0 md:border-r border-grid px-5 lg:px-6 py-8 md:py-14 flex md:flex-col justify-between items-baseline md:items-start">
          <div className="space-y-1">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
              Section {approach.sectionIndex}
            </span>
            <h1
              id="approach-heading"
              className="font-sans-editorial text-sm font-medium tracking-[0.02em] text-[var(--ink-secondary)]"
            >
              {approach.sectionLabel}
            </h1>
          </div>

          <span
            aria-hidden="true"
            className="font-display text-6xl md:text-7xl lg:text-8xl leading-none text-[var(--ink-primary)] opacity-85 select-none"
          >
            {approach.sectionIndex}
          </span>
        </div>

        {/* Five-Part Editorial Composition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {approach.items.map((item) => (
            <PrincipleCell key={item.index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
