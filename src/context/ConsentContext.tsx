"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ConsentStatus = "unset" | "granted" | "denied";

interface ConsentContextValue {
  status: ConsentStatus;
  hasAnalyticsConsent: boolean;
  acceptAnalytics: () => void;
  rejectAnalytics: () => void;
  resetConsent: () => void;
}

const CONSENT_STORAGE_KEY = "aron-roni-analytics-consent";

const ConsentContext = createContext<ConsentContextValue | null>(null);

function syncGtagConsent(granted: boolean) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>("unset");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === "granted" || saved === "denied") {
        setStatus(saved);
        syncGtagConsent(saved === "granted");
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const acceptAnalytics = useCallback(() => {
    setStatus("granted");
    syncGtagConsent(true);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, "granted");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const rejectAnalytics = useCallback(() => {
    setStatus("denied");
    syncGtagConsent(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, "denied");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const resetConsent = useCallback(() => {
    setStatus("unset");
    syncGtagConsent(false);
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <ConsentContext.Provider
      value={{
        status,
        hasAnalyticsConsent: status === "granted",
        acceptAnalytics,
        rejectAnalytics,
        resetConsent,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}
