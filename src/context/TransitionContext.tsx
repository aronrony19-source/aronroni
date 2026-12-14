"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TransitionContextValue {
  navigate: (href: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const lockRef = useRef(false);

  const navigate = useCallback(
    (href: string) => {
      const targetPath = href.split("#")[0] || "/";
      if (targetPath === pathname) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }

      if (lockRef.current) return;

      if (reducedMotion) {
        router.push(href);
        return;
      }

      const stage = document.querySelector("[data-page-stage]");
      if (!stage) {
        router.push(href);
        return;
      }

      lockRef.current = true;
      setIsTransitioning(true);

      gsap.killTweensOf(stage);
      gsap.to(stage, {
        opacity: 0,
        y: -10,
        duration: 0.24,
        ease: "power2.in",
        onComplete: () => {
          router.push(href);
          // Safety release in case navigation finishes swiftly
          window.setTimeout(() => {
            lockRef.current = false;
            setIsTransitioning(false);
          }, 120);
        },
      });
    },
    [pathname, reducedMotion, router]
  );

  return (
    <TransitionContext.Provider value={{ navigate, isTransitioning }}>
      {children}
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition must be used within a TransitionProvider");
  }
  return ctx;
}
