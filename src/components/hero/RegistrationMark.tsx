"use client";

import React from "react";

interface RegistrationMarkProps {
  compositionIndex: number;
  totalCompositions: number;
  onCycle: () => void;
  className?: string;
}

export function RegistrationMark({
  compositionIndex,
  totalCompositions,
  onCycle,
  className = "",
}: RegistrationMarkProps) {
  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={`Cycle typographic composition (currently proof ${compositionIndex + 1} of ${totalCompositions})`}
      title="Cycle typographic proof composition"
      className={`group relative inline-flex flex-col items-center gap-1.5 cursor-pointer bg-transparent border-0 p-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] ${className}`}
    >
      <svg
        width="54"
        height="54"
        viewBox="0 0 54 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-500 ease-out group-hover:rotate-45"
        aria-hidden="true"
      >
        <circle
          cx="27"
          cy="27"
          r="20"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="27" cy="27" r="4.5" fill="currentColor" />
        {/* Hairline press registration crosshairs visible subtly on hover/focus */}
        <line
          x1="27"
          y1="1"
          x2="27"
          y2="11"
          stroke="currentColor"
          strokeWidth="0.9"
          className="opacity-0 transition-opacity duration-300 group-hover:opacity-75 group-focus-visible:opacity-75"
        />
        <line
          x1="27"
          y1="43"
          x2="27"
          y2="53"
          stroke="currentColor"
          strokeWidth="0.9"
          className="opacity-0 transition-opacity duration-300 group-hover:opacity-75 group-focus-visible:opacity-75"
        />
        <line
          x1="1"
          y1="27"
          x2="11"
          y2="27"
          stroke="currentColor"
          strokeWidth="0.9"
          className="opacity-0 transition-opacity duration-300 group-hover:opacity-75 group-focus-visible:opacity-75"
        />
        <line
          x1="43"
          y1="27"
          x2="53"
          y2="27"
          stroke="currentColor"
          strokeWidth="0.9"
          className="opacity-0 transition-opacity duration-300 group-hover:opacity-75 group-focus-visible:opacity-75"
        />
      </svg>
      <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase opacity-65 transition-opacity group-hover:opacity-100">
        0{compositionIndex + 1}/0{totalCompositions}
      </span>
    </button>
  );
}
