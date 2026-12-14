"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface SiliconFabContextValue {
  clkEnabled: boolean;
  effectiveClk: boolean;
  reducedMotion: boolean;
  toggleClk: () => void;
}

const SiliconFabContext = createContext<SiliconFabContextValue | null>(null);

export function SiliconFabProvider({ children }: { children: ReactNode }) {
  const [clkEnabled, setClkEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();

    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const toggleClk = useCallback(() => {
    setClkEnabled((prev) => !prev);
  }, []);

  const value = useMemo<SiliconFabContextValue>(
    () => ({
      clkEnabled,
      effectiveClk: clkEnabled && !reducedMotion,
      reducedMotion,
      toggleClk,
    }),
    [clkEnabled, reducedMotion, toggleClk],
  );

  return (
    <SiliconFabContext.Provider value={value}>
      {children}
    </SiliconFabContext.Provider>
  );
}

export function useSiliconFab(): SiliconFabContextValue {
  const ctx = useContext(SiliconFabContext);
  if (!ctx) {
    throw new Error("useSiliconFab must be used within a SiliconFabProvider");
  }
  return ctx;
}
