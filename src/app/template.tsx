"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Template({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      ScrollTrigger.refresh();
      return;
    }

    const isHome = pathname === "/";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: isHome ? 0 : 14,
        },
        {
          opacity: 1,
          y: 0,
          duration: isHome ? 0.35 : 0.48,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
    });

    return () => ctx.revert();
  }, [pathname, reducedMotion]);

  return (
    <div
      ref={stageRef}
      data-page-stage=""
      className="flex-1 flex flex-col min-h-0"
    >
      {children}
    </div>
  );
}
