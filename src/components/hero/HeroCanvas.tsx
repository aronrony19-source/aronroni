"use client";

import React, { useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { InteractiveLetters } from "@/components/hero/InteractiveLetters";
import { RegistrationMark } from "@/components/hero/RegistrationMark";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { trackSocialClick } from "@/lib/analytics";

const COMPOSITION_MODES = 3;

export function HeroCanvas() {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [compositionIndex, setCompositionIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const cycleComposition = () => {
    setCompositionIndex((prev) => (prev + 1) % COMPOSITION_MODES);
  };

  const replayScramble = () => {
    setReplayKey((prev) => prev + 1);
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-identity-heading"
      className="flex-1 flex flex-col min-h-0"
    >
      {/* Desktop & Tablet Split: Left Sidebar + Main Experimental Canvas (single semantic aside/H1) */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[24%_1fr] lg:grid-cols-[20%_1fr] min-h-0">
        {/* Identity Sidebar: sits left on md+, flows below canvas on mobile */}
        <aside
          aria-label="Aron Roni introduction and social profiles"
          className="order-2 md:order-1 flex flex-col justify-end border-t md:border-t-0 md:border-r border-grid px-5 lg:px-6 py-6 md:pt-8 md:pb-6"
        >
          <div className="space-y-4">
            <div>
              <h1
                id="hero-identity-heading"
                className="font-display text-2xl lg:text-[26px] leading-tight font-semibold text-[var(--ink-primary)]"
              >
                {portfolioConfig.identity.name}
              </h1>
              <p className="font-display italic text-sm text-[var(--ink-secondary)] mt-0.5">
                {portfolioConfig.identity.subtitle}
              </p>
            </div>

            <p className="font-sans-editorial text-sm md:text-xs lg:text-[13px] leading-[1.6] text-[var(--ink-secondary)]">
              {portfolioConfig.identity.sidebarIntro}
            </p>

            <div className="h-px w-full bg-[var(--grid-line)] opacity-70" />

            <ul className="flex flex-wrap md:flex-col gap-x-5 gap-y-1.5 pt-1">
              {portfolioConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    onClick={() => trackSocialClick(social.label, social.href)}
                    className="group inline-flex items-center gap-1.5 font-sans-editorial text-xs lg:text-[13px] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                  >
                    <span>{social.label}</span>
                    <span
                      className="font-mono-tech text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Typographic Exhibition Canvas */}
        <div
          ref={canvasRef}
          className="order-1 md:order-2 hero-typographic-canvas relative overflow-hidden bg-[var(--bg-paper)] min-h-[380px] md:min-h-0"
        >
          {/* 8 Independent Interactive Decorative Letterforms */}
          <InteractiveLetters
            compositionIndex={compositionIndex}
            replayKey={replayKey}
            containerRef={canvasRef}
          />

          {/* Desktop/Tablet Negative-Space Statement */}
          <div className="hidden md:block absolute left-[10%] lg:left-[11.5%] top-[40.5%] lg:top-[40.5%] max-w-[250px] lg:max-w-[295px] z-10 pointer-events-none">
            <p className="font-display text-base lg:text-[19px] leading-[1.35] text-[var(--ink-dark)]">
              {portfolioConfig.identity.heroStatement}
            </p>
            <div
              className="mt-2.5 h-px w-8 bg-[var(--ink-secondary)]"
              aria-hidden="true"
            />
          </div>

          {/* Desktop/Tablet Interactive Registration Mark */}
          <div className="hidden md:block absolute right-[9%] lg:right-[10.5%] top-[38%] lg:top-[38%] z-20">
            <RegistrationMark
              compositionIndex={compositionIndex}
              totalCompositions={COMPOSITION_MODES}
              onCycle={cycleComposition}
            />
          </div>

          {/* Subtle Exhibition Guide & Replay (Bottom Left of Canvas on Desktop) */}
          <div className="hidden md:flex items-center gap-3 absolute left-4 bottom-2.5 z-20">
            <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] opacity-55 pointer-events-none">
              Drag letters · Click mark to recompose
            </span>
            <span
              className="font-mono-tech text-[10px] text-[var(--ink-secondary)] opacity-40 pointer-events-none"
              aria-hidden="true"
            >
              /
            </span>
            <button
              type="button"
              onClick={replayScramble}
              className="bg-transparent border-0 p-0 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] opacity-65 hover:opacity-100 hover:text-[var(--ink-primary)] underline underline-offset-4 cursor-pointer"
            >
              Replay
            </button>
          </div>

          {/* Subtle Journal & Privacy Index Links (Bottom Right of Canvas on Desktop) */}
          <div className="hidden md:flex items-center gap-3 absolute right-4 bottom-2.5 z-20 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
            <TransitionLink
              href="/journal"
              className="opacity-60 hover:opacity-100 hover:text-[var(--ink-primary)] underline underline-offset-4"
            >
              Journal
            </TransitionLink>
            <span className="opacity-35" aria-hidden="true">
              /
            </span>
            <TransitionLink
              href="/privacy"
              className="opacity-60 hover:opacity-100 hover:text-[var(--ink-primary)] underline underline-offset-4"
            >
              Privacy
            </TransitionLink>
          </div>

          {/* Mobile Statement + Registration Mark */}
          <div className="md:hidden border-t border-grid mx-4 mt-4 pt-5 pb-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-lg leading-[1.35] text-[var(--ink-dark)] max-w-[230px]">
                  {portfolioConfig.identity.heroStatement}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <div
                    className="h-px w-8 bg-[var(--ink-secondary)]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={replayScramble}
                    className="bg-transparent border-0 p-0 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] opacity-70 underline underline-offset-4 cursor-pointer"
                  >
                    Replay
                  </button>
                </div>
              </div>
              <RegistrationMark
                compositionIndex={compositionIndex}
                totalCompositions={COMPOSITION_MODES}
                onCycle={cycleComposition}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
