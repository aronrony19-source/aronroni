"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioConfig } from "@/config/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function ProfileSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal='profile']", {
        y: 12,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { profile, identity } = portfolioConfig;

  return (
    <section
      id="profile"
      ref={sectionRef}
      aria-labelledby="profile-heading"
      className="border-b border-grid"
    >
      <div className="grid grid-cols-1 md:grid-cols-[24%_1fr] lg:grid-cols-[20%_1fr]">
        {/* Left Editorial Margin Column */}
        <div className="border-b md:border-b-0 md:border-r border-grid px-5 lg:px-6 py-8 md:py-14 flex md:flex-col justify-between items-baseline md:items-start">
          <div data-reveal="profile" className="space-y-1">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 block">
              Section {profile.sectionIndex}
            </span>
            <p className="font-sans-editorial text-sm font-medium tracking-[0.02em] text-[var(--ink-secondary)]">
              {profile.sectionLabel}
            </p>
          </div>

          <span
            data-reveal="profile"
            aria-hidden="true"
            className="font-display text-6xl md:text-7xl lg:text-8xl leading-none text-[var(--ink-primary)] opacity-85 select-none"
          >
            {profile.sectionIndex}
          </span>
        </div>

        {/* Right Asymmetrical Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.85fr]">
          {/* Editorial Essay Column */}
          <div className="px-5 sm:px-8 lg:px-12 py-10 md:py-14 lg:py-20 border-b lg:border-b-0 lg:border-r border-grid flex flex-col justify-between gap-10">
            <div className="space-y-7 max-w-2xl">
              <h1
                id="profile-heading"
                data-reveal="profile"
                className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)]"
              >
                {profile.heading}
              </h1>

              <div
                data-reveal="profile"
                className="h-px w-16 bg-[var(--grid-line)]"
                aria-hidden="true"
              />

              <p
                data-reveal="profile"
                className="font-sans-editorial text-base sm:text-lg leading-[1.7] text-[var(--ink-secondary)]"
              >
                {profile.body}
              </p>
            </div>

            <div
              data-reveal="profile"
              className="pt-6 border-t border-grid flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-secondary)] opacity-65 shrink-0">
                {profile.noteLabel}
              </span>
              <p className="font-mono-tech text-xs leading-relaxed text-[var(--ink-secondary)] opacity-85">
                {profile.noteText}
              </p>
            </div>
          </div>

          {/* Authentic Portrait Plate (or Honest Specimen Frame if not yet provided) */}
          <div className="px-5 sm:px-8 py-10 md:py-14 lg:py-20 flex flex-col justify-between bg-[var(--bg-paper)]">
            <div data-reveal="profile" className="space-y-3">
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] opacity-70">
                <span>Fig. 01</span>
                <span>{identity.name}</span>
              </div>

              {identity.portraitUrl ? (
                <figure className="border border-grid p-2 bg-[var(--bg-paper-elevated)] m-0">
                  <Image
                    src={identity.portraitUrl}
                    alt={identity.portraitAlt}
                    width={identity.portraitWidth}
                    height={identity.portraitHeight}
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority
                    className="w-full h-auto block"
                  />
                </figure>
              ) : (
                <div
                  aria-label="Portrait frame awaiting authentic photograph"
                  className="relative border border-grid aspect-[4/5] flex flex-col justify-between p-5 bg-[var(--bg-paper-elevated)]/45"
                >
                  {/* Corner registration crosshairs */}
                  <div className="flex justify-between font-mono-tech text-[10px] text-[var(--ink-secondary)] opacity-55">
                    <span>+</span>
                    <span>+</span>
                  </div>

                  <div className="my-auto text-center space-y-3 px-2">
                    <div className="inline-flex h-12 w-12 items-center justify-center border border-grid font-display italic text-xl text-[var(--ink-primary)]">
                      AR
                    </div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                      Portrait Plate
                    </p>
                    <p className="font-sans-editorial text-xs leading-relaxed text-[var(--ink-secondary)] opacity-75 max-w-[200px] mx-auto">
                      No synthetic image generated. Reserved exclusively for an
                      authentic photograph supplied by Aron.
                    </p>
                  </div>

                  <div className="flex justify-between font-mono-tech text-[10px] text-[var(--ink-secondary)] opacity-55">
                    <span>+</span>
                    <span>+</span>
                  </div>
                </div>
              )}
            </div>

            <p
              data-reveal="profile"
              className="mt-4 font-mono-tech text-[11px] text-[var(--ink-secondary)] opacity-65"
            >
              {identity.portraitUrl
                ? identity.portraitCaption ?? `Authentic portrait — ${identity.name}`
                : "Plate 01 / Reserved for authentic photography"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
