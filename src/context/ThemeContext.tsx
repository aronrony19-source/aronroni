"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { PORTFOLIO_THEMES, type ThemeId } from "@/config/portfolio";

export type AppearanceMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeId;
  mode: AppearanceMode;
  setTheme: (theme: ThemeId) => void;
  setMode: (mode: AppearanceMode) => void;
  toggleMode: () => void;
}

const THEME_STORAGE_KEY = "aron-roni-portfolio-theme";
const MODE_STORAGE_KEY = "aron-roni-portfolio-mode";

const ThemeContext = createContext<ThemeContextValue | null>(null);

const VALID_THEME_IDS = new Set<ThemeId>(PORTFOLIO_THEMES.map((t) => t.id));

function applyModeToDom(mode: AppearanceMode) {
  document.documentElement.setAttribute("data-mode", mode);
  document.documentElement.style.colorScheme = mode;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("vintage-blue");
  const [mode, setModeState] = useState<AppearanceMode>("light");

  useEffect(() => {
    // 1. Restore colour palette
    try {
      const savedTheme = window.localStorage.getItem(
        THEME_STORAGE_KEY
      ) as ThemeId | null;
      if (savedTheme && VALID_THEME_IDS.has(savedTheme)) {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "vintage-blue");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "vintage-blue");
    }

    // 2. Restore appearance mode or fall back to user's system default setting
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    let hasSavedMode = false;

    try {
      const savedMode = window.localStorage.getItem(MODE_STORAGE_KEY);
      if (savedMode === "light" || savedMode === "dark") {
        hasSavedMode = true;
        setModeState(savedMode);
        applyModeToDom(savedMode);
      }
    } catch {
      // Ignore storage restrictions
    }

    if (!hasSavedMode) {
      const systemMode: AppearanceMode = mediaQuery.matches ? "dark" : "light";
      setModeState(systemMode);
      applyModeToDom(systemMode);
    }

    // Track OS/browser appearance changes when user hasn't manually overridden mode
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return;
      } catch {
        // Continue with system fallback
      }
      const nextMode: AppearanceMode = event.matches ? "dark" : "light";
      setModeState(nextMode);
      applyModeToDom(nextMode);
    };

    mediaQuery.addEventListener("change", onSystemChange);
    return () => mediaQuery.removeEventListener("change", onSystemChange);
  }, []);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    setThemeState(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setMode = useCallback((nextMode: AppearanceMode) => {
    setModeState(nextMode);
    applyModeToDom(nextMode);
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const next: AppearanceMode = prev === "dark" ? "light" : "dark";
      applyModeToDom(next);
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, next);
      } catch {
        // Ignore storage access restrictions
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, mode, setTheme, setMode, toggleMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
