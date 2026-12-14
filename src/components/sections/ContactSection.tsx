"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioConfig } from "@/config/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackSocialClick } from "@/lib/analytics";
import { TransitionLink } from "@/components/navigation/TransitionLink";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal='contact']", {
        y: 12,
        duration: 0.55,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { contact, socials } = portfolioConfig;
  const emailSocial = socials.find((s) => s.label.toLowerCase() === "email");
  const emailDisplay = emailSocial
    ? emailSocial.href.replace(/^mailto:/, "")
    : "hello@aronroni.com";

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-paper)]"
    >
      {/* Publication Closing Spread */}
      <div className="px-5 sm:px-10 lg:px-14 pt-14 sm:pt-20 pb-12 border-b border-grid">
        <div
          data-reveal="contact"
          className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-70 mb-10"
        >
          <span>
            Section {contact.sectionIndex} / {contact.sectionLabel}
          </span>
          <span>Colophon</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-12 items-end">
          {/* Oversized Typography: LET'S CONNECT. */}
          <h1
            id="contact-heading"
            data-reveal="contact"
            className="font-display leading-[0.88] tracking-[-0.03em] text-[var(--ink-primary)] select-none"
            style={{ fontSize: "clamp(4.1rem, 11.5vw, 10.75rem)" }}
          >
            <span className="block">{contact.headlineLines[0]}</span>
            <span className="block pl-6 sm:pl-14 italic">
              {contact.headlineLines[1]}
            </span>
          </h1>

          {/* Direct Channels */}
          <div data-reveal="contact" className="space-y-6 pb-2">
            <div className="border-t border-grid pt-4 space-y-1">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-65 block">
                Direct Correspondence
              </span>
              {emailSocial && (
                <a
                  href={emailSocial.href}
                  onClick={() => trackSocialClick("Email", emailSocial.href)}
                  className="font-display text-2xl sm:text-3xl text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors break-all"
                >
                  {emailDisplay}
                </a>
              )}
            </div>

            <div className="border-t border-grid pt-4">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] opacity-65 block mb-3">
                Index Links
              </span>
              <ul className="flex flex-wrap gap-x-8 gap-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      onClick={() =>
                        trackSocialClick(social.label, social.href)
                      }
                      className="group inline-flex items-center gap-1.5 font-sans-editorial text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                    >
                      <span>{social.label}</span>
                      <span
                        className="font-mono-tech text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Editorial Footer */}
      <footer className="px-5 sm:px-10 lg:px-14 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech text-[11px] tracking-[0.04em] text-[var(--ink-secondary)] opacity-85">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{contact.footerLines[0]}</span>
          <span className="opacity-45 hidden sm:inline" aria-hidden="true">
            /
          </span>
          <span>{contact.footerLines[1]}</span>
          <span className="opacity-45 hidden sm:inline" aria-hidden="true">
            /
          </span>
          <TransitionLink
            href="/journal"
            className="underline underline-offset-4 hover:text-[var(--ink-primary)]"
          >
            Journal
          </TransitionLink>
          <span className="opacity-45" aria-hidden="true">
            /
          </span>
          <TransitionLink
            href="/privacy"
            className="underline underline-offset-4 hover:text-[var(--ink-primary)]"
          >
            Privacy
          </TransitionLink>
        </div>
        <span>{contact.footerLines[2]}</span>
      </footer>
    </section>
  );
}
