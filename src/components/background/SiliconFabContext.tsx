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
  hideNavbar: boolean;
  toastMessage: string | null;
  toggleClk: () => void;
  setHideNavbar: (hidden: boolean) => void;
  showToast: (message: string) => void;
}

const SiliconFabContext = createContext<SiliconFabContextValue | null>(null);

export function SiliconFabProvider({ children }: { children: ReactNode }) {
  const [clkEnabled, setClkEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hideNavbar, setHideNavbar] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 1950);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const value = useMemo<SiliconFabContextValue>(
    () => ({
      clkEnabled,
      effectiveClk: clkEnabled && !reducedMotion,
      reducedMotion,
      hideNavbar,
      toastMessage,
      toggleClk,
      setHideNavbar,
      showToast,
    }),
    [clkEnabled, hideNavbar, reducedMotion, showToast, toastMessage, toggleClk],
  );

  return (
    <SiliconFabContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="sc-toast-pill pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-[#6ee7d8]/45 bg-[#0c1224]/95 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[#6ee7d8] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}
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
