"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface LetterPose {
  left: string;
  top: string;
  rotate: number;
  scale: number;
  depth: number;
}

interface LetterSpec {
  id: string;
  char: string;
  poses: [LetterPose, LetterPose, LetterPose];
  mobileOffset: { y: string; rotate: number; scale: number };
}

/**
 * Eight independent letterforms of "ARON RONI".
 * Pose 0 mirrors the upright, plumb alignment of the reference grid with
 * asymmetric vertical rhythm and clear negative space for the statement.
 * Pose 1 & 2 offer alternate editorial proofs cycled via the registration mark.
 */
const LETTERS: LetterSpec[] = [
  {
    id: "a-1",
    char: "A",
    poses: [
      { left: "2%", top: "1.5%", rotate: 0, scale: 1, depth: 0.7 },
      { left: "4%", top: "3%", rotate: -2, scale: 0.96, depth: 0.8 },
      { left: "2.5%", top: "1%", rotate: 0, scale: 1.02, depth: 0.65 },
    ],
    mobileOffset: { y: "0%", rotate: 0, scale: 1 },
  },
  {
    id: "r-1",
    char: "r",
    poses: [
      { left: "26%", top: "2%", rotate: 0, scale: 0.96, depth: 0.95 },
      { left: "28%", top: "14%", rotate: -1.5, scale: 0.92, depth: 1.0 },
      { left: "24%", top: "0%", rotate: 0, scale: 0.95, depth: 0.85 },
    ],
    mobileOffset: { y: "-4%", rotate: 0, scale: 0.96 },
  },
  {
    id: "o-1",
    char: "o",
    poses: [
      { left: "44.5%", top: "14.5%", rotate: 0, scale: 0.96, depth: 1.15 },
      { left: "49%", top: "4%", rotate: 1.5, scale: 0.94, depth: 1.1 },
      { left: "46.5%", top: "18%", rotate: 0, scale: 1, depth: 1.2 },
    ],
    mobileOffset: { y: "10%", rotate: 0, scale: 0.96 },
  },
  {
    id: "n-1",
    char: "n",
    poses: [
      { left: "67.5%", top: "2%", rotate: 0, scale: 0.98, depth: 0.8 },
      { left: "71%", top: "15%", rotate: -1.5, scale: 0.94, depth: 0.9 },
      { left: "68%", top: "1%", rotate: 0, scale: 1.02, depth: 0.75 },
    ],
    mobileOffset: { y: "2%", rotate: 0, scale: 0.98 },
  },
  {
    id: "r-2",
    char: "R",
    poses: [
      { left: "18%", top: "55.5%", rotate: 0, scale: 1.02, depth: 0.9 },
      { left: "8%", top: "56%", rotate: 1.5, scale: 0.98, depth: 0.85 },
      { left: "21%", top: "53%", rotate: 0, scale: 1, depth: 0.95 },
    ],
    mobileOffset: { y: "0%", rotate: 0, scale: 1.02 },
  },
  {
    id: "o-2",
    char: "o",
    poses: [
      { left: "44%", top: "61.5%", rotate: 0, scale: 1, depth: 1.2 },
      { left: "36%", top: "55%", rotate: -1.5, scale: 0.95, depth: 1.1 },
      { left: "44%", top: "62%", rotate: 0, scale: 1.02, depth: 1.25 },
    ],
    mobileOffset: { y: "8%", rotate: 0, scale: 0.98 },
  },
  {
    id: "n-2",
    char: "n",
    poses: [
      { left: "66%", top: "52.5%", rotate: 0, scale: 0.98, depth: 0.85 },
      { left: "61%", top: "60%", rotate: 1.5, scale: 0.94, depth: 0.9 },
      { left: "65%", top: "50%", rotate: 0, scale: 1, depth: 0.8 },
    ],
    mobileOffset: { y: "-3%", rotate: 0, scale: 0.96 },
  },
  {
    id: "i-1",
    char: "i",
    poses: [
      { left: "87.5%", top: "51%", rotate: 0, scale: 0.98, depth: 1.05 },
      { left: "86.5%", top: "43%", rotate: -2, scale: 0.95, depth: 1.15 },
      { left: "86%", top: "54%", rotate: 0, scale: 1.02, depth: 1 },
    ],
    mobileOffset: { y: "6%", rotate: 0, scale: 0.98 },
  },
];

interface EditorialScatter {
  startX: number;
  startY: number;
  startRot: number;
}

/**
 * Generates crisp, GPU-friendly shuffled offsets (pure x/y/rotation, no scale rasterization)
 * so letters glide rapidly and smoothly into plumb editorial alignment.
 */
function generateEditorialScatter(
  width: number,
  height: number,
  compositionIdx: number
): EditorialScatter[] {
  const shuffledSlots = [...Array(LETTERS.length).keys()].sort(
    () => Math.random() - 0.5
  );

  return LETTERS.map((letter, idx) => {
    const pose = letter.poses[compositionIdx];
    const homeX = (parseFloat(pose.left) / 100) * width;
    const homeY = (parseFloat(pose.top) / 100) * height;

    const slot = shuffledSlots[idx];
    const col = slot % 4;
    const row = Math.floor(slot / 4);

    const scatterX = (col * 0.22 + 0.08 + Math.random() * 0.08) * width;
    const scatterY = (row * 0.38 + 0.08 + Math.random() * 0.18) * height;

    const tiltDir = idx % 2 === 0 ? 1 : -1;
    const startRot = pose.rotate + tiltDir * (4 + Math.random() * 6);

    return {
      startX: Math.round(scatterX - homeX),
      startY: Math.round(scatterY - homeY),
      startRot,
    };
  });
}

interface InteractiveLettersProps {
  compositionIndex: number;
  replayKey: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function InteractiveLetters({
  compositionIndex,
  replayKey,
  containerRef,
}: InteractiveLettersProps) {
  const reducedMotion = useReducedMotion();
  const desktopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragTargetRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isAnimatingEntrance = useRef(true);
  const prevCompositionRef = useRef(compositionIndex);
  const draggingId = useRef<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const poseRef = useRef(compositionIndex);
  poseRef.current = compositionIndex;

  // Fast, GPU-composited entrance glide into alignment
  useEffect(() => {
    const desktopEls = desktopRefs.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    const mobileEls = mobileRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );

    if (reducedMotion) {
      desktopEls.forEach((el, idx) => {
        const pose = LETTERS[idx].poses[poseRef.current];
        gsap.set(el, {
          left: pose.left,
          top: pose.top,
          x: 0,
          y: 0,
          rotation: pose.rotate,
          scale: pose.scale,
          opacity: 1,
        });
      });
      mobileEls.forEach((el, idx) => {
        const mob = LETTERS[idx].mobileOffset;
        gsap.set(el, {
          x: 0,
          y: mob.y,
          rotation: mob.rotate,
          scale: mob.scale,
          opacity: 1,
        });
      });
      isAnimatingEntrance.current = false;
      return;
    }

    isAnimatingEntrance.current = true;
    const rect = containerRef.current?.getBoundingClientRect();
    const width = rect?.width ?? 1000;
    const height = rect?.height ?? 650;
    const desktopScatters = generateEditorialScatter(
      width,
      height,
      poseRef.current
    );

    const ctx = gsap.context(() => {
      if (desktopEls.length) {
        desktopEls.forEach((el, idx) => {
          const pose = LETTERS[idx].poses[poseRef.current];
          const s = desktopScatters[idx];
          gsap.set(el, {
            left: pose.left,
            top: pose.top,
            x: s.startX,
            y: s.startY,
            rotation: s.startRot,
            scale: pose.scale,
            opacity: 0,
            force3D: true,
          });
        });

        gsap.to(desktopEls, {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: (i) => LETTERS[i].poses[poseRef.current].rotate,
          duration: 1.25,
          stagger: 0.05,
          ease: "power3.out",
          force3D: true,
          clearProps: "willChange",
          onComplete: () => {
            isAnimatingEntrance.current = false;
          },
        });
      }

      if (mobileEls.length) {
        mobileEls.forEach((el, idx) => {
          const mob = LETTERS[idx].mobileOffset;
          const tiltDir = idx % 2 === 0 ? 1 : -1;
          gsap.set(el, {
            x: Math.round((Math.random() - 0.5) * 110),
            y: Math.round((Math.random() - 0.5) * 80),
            rotation: mob.rotate + tiltDir * (4 + Math.random() * 5),
            scale: mob.scale,
            opacity: 0,
            force3D: true,
          });
        });

        gsap.to(mobileEls, {
          opacity: 1,
          x: 0,
          y: (i) => LETTERS[i].mobileOffset.y,
          rotation: (i) => LETTERS[i].mobileOffset.rotate,
          duration: 1.15,
          stagger: 0.045,
          ease: "power3.out",
          force3D: true,
        });
      }
    });

    return () => ctx.revert();
  }, [replayKey, reducedMotion, containerRef]);

  // Smooth transition between the 3 editorial proof compositions when clicking the registration mark
  useEffect(() => {
    if (prevCompositionRef.current === compositionIndex) return;
    prevCompositionRef.current = compositionIndex;

    desktopRefs.current.forEach((el, idx) => {
      if (!el) return;
      const pose = LETTERS[idx].poses[compositionIndex];
      if (reducedMotion) {
        gsap.set(el, {
          left: pose.left,
          top: pose.top,
          rotation: pose.rotate,
          scale: pose.scale,
        });
      } else {
        gsap.to(el, {
          left: pose.left,
          top: pose.top,
          x: 0,
          y: 0,
          rotation: pose.rotate,
          scale: pose.scale,
          duration: 0.95,
          ease: "power3.out",
        });
      }
    });
  }, [compositionIndex, reducedMotion]);

  // Restrained cursor-driven displacement (desktop pointer devices only)
  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const quickX = desktopRefs.current.map((el) =>
      el ? gsap.quickTo(el, "x", { duration: 0.55, ease: "power2.out" }) : null
    );
    const quickY = desktopRefs.current.map((el) =>
      el ? gsap.quickTo(el, "y", { duration: 0.55, ease: "power2.out" }) : null
    );

    const handlePointerMove = (e: PointerEvent) => {
      if (draggingId.current || isAnimatingEntrance.current) return;
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      LETTERS.forEach((letter, idx) => {
        const depth = letter.poses[poseRef.current].depth;
        quickX[idx]?.(nx * 14 * depth);
        quickY[idx]?.(ny * 10 * depth);
      });
    };

    const handlePointerLeave = () => {
      if (isAnimatingEntrance.current) return;
      LETTERS.forEach((_, idx) => {
        quickX[idx]?.(0);
        quickY[idx]?.(0);
      });
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [containerRef, reducedMotion]);

  // Pointer drag-and-spring-back handler for individual letters
  const handleLetterPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    idx: number,
    id: string,
    isMobile = false
  ) => {
    if (reducedMotion || isAnimatingEntrance.current) return;
    const target = isMobile
      ? mobileRefs.current[idx]
      : dragTargetRefs.current[idx];
    if (!target) return;

    target.setPointerCapture(e.pointerId);
    draggingId.current = id;
    setActiveId(id);

    const startX = e.clientX;
    const startY = e.clientY;
    gsap.killTweensOf(target);

    const onMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      gsap.set(target, {
        x: dx,
        y: dy,
        rotation: Math.max(-6, Math.min(6, dx * 0.035)),
      });
    };

    const onEnd = () => {
      draggingId.current = null;
      setActiveId(null);
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onEnd);
      target.removeEventListener("pointercancel", onEnd);

      const restY = isMobile ? LETTERS[idx].mobileOffset.y : 0;
      const restRot = isMobile ? LETTERS[idx].mobileOffset.rotate : 0;
      const restScale = isMobile ? LETTERS[idx].mobileOffset.scale : 1;

      gsap.to(target, {
        x: 0,
        y: restY,
        rotation: restRot,
        scale: restScale,
        duration: 0.65,
        ease: "power3.out",
      });
    };

    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerup", onEnd);
    target.addEventListener("pointercancel", onEnd);
  };

  return (
    <>
      {/* Desktop & Tablet Experimental Free-Form Letter Layer (decorative; semantic H1 lives in sidebar) */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {LETTERS.map((letter, idx) => {
          const isActive = activeId === letter.id;

          return (
            <div
              key={letter.id}
              ref={(el) => {
                desktopRefs.current[idx] = el;
              }}
              className="hero-letter-init absolute pointer-events-auto opacity-0"
              style={{ willChange: "transform, opacity" }}
            >
              <button
                ref={(el) => {
                  dragTargetRefs.current[idx] = el;
                }}
                type="button"
                tabIndex={-1}
                onPointerDown={(e) =>
                  handleLetterPointerDown(e, idx, letter.id, false)
                }
                onMouseEnter={() => {
                  if (
                    reducedMotion ||
                    draggingId.current ||
                    isAnimatingEntrance.current
                  )
                    return;
                  const el = dragTargetRefs.current[idx];
                  if (!el) return;
                  gsap.to(el, {
                    rotation: idx % 2 === 0 ? -2.5 : 2.5,
                    scale: 1.03,
                    duration: 0.28,
                    ease: "power2.out",
                  });
                }}
                onMouseLeave={() => {
                  if (
                    reducedMotion ||
                    draggingId.current ||
                    isAnimatingEntrance.current
                  )
                    return;
                  const el = dragTargetRefs.current[idx];
                  if (!el) return;
                  gsap.to(el, {
                    rotation: 0,
                    scale: 1,
                    duration: 0.35,
                    ease: "power2.out",
                  });
                }}
                onFocus={() => {
                  if (reducedMotion || isAnimatingEntrance.current) return;
                  const el = dragTargetRefs.current[idx];
                  if (!el) return;
                  gsap.to(el, {
                    rotation: idx % 2 === 0 ? -2 : 2,
                    scale: 1.03,
                    duration: 0.25,
                  });
                }}
                onBlur={() => {
                  if (reducedMotion) return;
                  const el = dragTargetRefs.current[idx];
                  if (!el) return;
                  gsap.to(el, {
                    rotation: 0,
                    scale: 1,
                    duration: 0.3,
                  });
                }}
                className={`letter-draggable hero-letter-size font-display font-semibold block bg-transparent border-0 p-0 leading-[0.86] tracking-[-0.025em] transition-colors duration-200 cursor-grab active:cursor-grabbing ${
                  isActive
                    ? "text-[var(--ink-secondary)]"
                    : "text-[var(--ink-primary)] hover:text-[var(--ink-secondary)]"
                }`}
              >
                {letter.char}
              </button>
            </div>
          );
        })}
      </div>

      {/* Dedicated Mobile Vertical Asymmetric Poster Composition */}
      <div
        className="md:hidden px-4 pt-6 pb-4 select-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="grid grid-cols-4 items-baseline justify-items-center gap-x-1">
          {LETTERS.slice(0, 4).map((letter, idx) => (
            <button
              key={letter.id}
              ref={(el) => {
                mobileRefs.current[idx] = el;
              }}
              type="button"
              tabIndex={-1}
              onPointerDown={(e) =>
                handleLetterPointerDown(e, idx, letter.id, true)
              }
              style={{
                fontSize: "clamp(4.4rem, 21vw, 6.2rem)",
              }}
              className="hero-letter-init letter-draggable font-display font-semibold bg-transparent border-0 p-0 leading-[0.88] text-[var(--ink-primary)] active:text-[var(--ink-secondary)] cursor-grab active:cursor-grabbing opacity-0"
            >
              {letter.char}
            </button>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-4 items-baseline justify-items-center gap-x-1 pl-3">
          {LETTERS.slice(4, 8).map((letter, sliceIdx) => {
            const idx = sliceIdx + 4;
            return (
              <button
                key={letter.id}
                ref={(el) => {
                  mobileRefs.current[idx] = el;
                }}
                type="button"
                tabIndex={-1}
                onPointerDown={(e) =>
                  handleLetterPointerDown(e, idx, letter.id, true)
                }
                style={{
                  fontSize: "clamp(4.4rem, 21vw, 6.2rem)",
                }}
                className="hero-letter-init letter-draggable font-display font-semibold bg-transparent border-0 p-0 leading-[0.88] text-[var(--ink-primary)] active:text-[var(--ink-secondary)] cursor-grab active:cursor-grabbing opacity-0"
              >
                {letter.char}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
