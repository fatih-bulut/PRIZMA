"use client";

// ============================================================
// PRIZMA — Adaptive UI Mode Context
// Centralized mode state management for the entire app
// ============================================================

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { AdaptiveMode, ADAPTIVE_MODE_INFO } from "@/types";

interface AdaptiveModeContextType {
  mode: AdaptiveMode;
  setMode: (mode: AdaptiveMode) => void;
  modeInfo: (typeof ADAPTIVE_MODE_INFO)[AdaptiveMode];
  isReduced: boolean; // true for low-stimulation
  isFocused: boolean; // true for focus mode
  isGuided: boolean;  // true for guided mode
  isReadingEase: boolean; // true for reading-ease mode
  getModeClasses: () => string;
}

const AdaptiveModeContext = createContext<AdaptiveModeContextType | undefined>(undefined);

export function AdaptiveModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<AdaptiveMode>("standard");

  const setMode = useCallback((newMode: AdaptiveMode) => {
    setModeState(newMode);
    // Store preference
    if (typeof window !== "undefined") {
      localStorage.setItem("prizma-adaptive-mode", newMode);
    }
  }, []);

  const isReduced = mode === "low-stimulation";
  const isFocused = mode === "focus";
  const isGuided = mode === "guided";
  const isReadingEase = mode === "reading-ease";

  const getModeClasses = useCallback(() => {
    const classes: string[] = [];
    switch (mode) {
      case "focus":
        classes.push("mode-focus");
        break;
      case "reading-ease":
        classes.push("mode-reading-ease");
        break;
      case "low-stimulation":
        classes.push("mode-low-stimulation");
        break;
      case "guided":
        classes.push("mode-guided");
        break;
      default:
        classes.push("mode-standard");
    }
    return classes.join(" ");
  }, [mode]);

  return (
    <AdaptiveModeContext.Provider
      value={{
        mode,
        setMode,
        modeInfo: ADAPTIVE_MODE_INFO[mode],
        isReduced,
        isFocused,
        isGuided,
        isReadingEase,
        getModeClasses,
      }}
    >
      {children}
    </AdaptiveModeContext.Provider>
  );
}

export function useAdaptiveMode() {
  const context = useContext(AdaptiveModeContext);
  if (!context) {
    throw new Error("useAdaptiveMode must be used within AdaptiveModeProvider");
  }
  return context;
}
