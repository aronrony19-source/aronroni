"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioConfig } from "@/config/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function VisionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal='vision']", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { vision } = portfolioConfig;

  return (
    <section
      id="vision"
      ref={sectionRef}
      aria-labelledby="vision-heading"
      className="border-b border-grid min-h-[78vh] flex flex-col justify-between px-5 sm:px-10 lg:px-16 py-14 sm:py-20 lg:py-24"
    >
      {/* Top Index Bar */}
      <div
        data-reveal="vision"
        className="flex items-center justify-between border-b border-grid pb-4"
      >
        <div className="flex items-center gap-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-75">
            {vision.sectionIndex} / {vision.sectionLabel}
          </span>
        </div>
        <span className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] opacity-60">
          Manifesto
        </span>
      </div>

      {/* Central Full-Screen Oversized Serif Composition */}
      <div className="my-auto py-12 sm:py-16 lg:py-20 max-w-5xl space-y-10 sm:space-y-14">
        <h2 id="vision-heading" className="sr-only">
          {vision.sectionLabel}
        </h2>

        <blockquote
          data-reveal="vision"
          className="font-display text-3xl sm:text-5xl lg:text-[58px] leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]"
        >
          “{vision.highlightedQuote}”
        </blockquote>

        <div
          data-reveal="vision"
          className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 md:gap-8 items-start pt-4"
        >
          <div className="h-px w-full bg-[var(--grid-line)] mt-3" aria-hidden="true" />
          <p className="font-sans-editorial text-base sm:text-lg lg:text-xl leading-[1.65] text-[var(--ink-secondary)] max-w-2xl">
            {vision.body}
          </p>
        </div>
      </div>

      {/* Bottom Registration Flourish */}
      <div
        data-reveal="vision"
        className="flex items-center justify-between pt-4 border-t border-grid font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-secondary)] opacity-60"
      >
        <span>Programming · Creativity · Artificial Intelligence</span>
        <span>Plate {vision.sectionIndex}</span>
      </div>
    </section>
  );
}
