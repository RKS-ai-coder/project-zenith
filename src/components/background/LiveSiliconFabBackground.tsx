"use client";

import { useEffect, useRef } from "react";
import ManhattanPcbCanvas from "./ManhattanPcbCanvas";
import { useSiliconFab } from "./SiliconFabContext";

const RULER_TICK_GROUPS = [4, 4, 4, 0] as const;

export default function LiveSiliconFabBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSiliconFab();

  // Desk-lamp copper reflection pointer tracking (disabled on coarse pointers)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    if (coarseQuery.matches) return;

    let rafId: number | null = null;
    let latestX = -999;
    let latestY = -999;

    const flush = () => {
      rafId = null;
      root.style.setProperty("--mx", `${latestX}px`);
      root.style.setProperty("--my", `${latestY}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      latestX = event.clientX;
      latestY = event.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handlePointerLeave = () => {
      latestX = -999;
      latestY = -999;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Gentle 0.12x vertical scroll parallax on wafer & IC die wireframes
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;

    if (reducedMotion) {
      el.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const offset = Math.round(window.scrollY * 0.12 * 10) / 10;
      el.style.transform = `translate3d(0, ${-offset}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080c17]"
    >
      {/* Layer 1a: Matte solder-mask 2.5% inline SVG noise grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.025]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="sc-solder-mask-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sc-solder-mask-noise)" />
      </svg>

      {/* Layer 1b: Dual-scale 48px hairline grid + 240px wafer fiducial crosshairs */}
      <div className="sc-fab-grid absolute inset-0" />
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="sc-fiducial-grid"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            {/* Crosshair centered at every 240px intersection (5 * 48px) */}
            <path
              d="M0 -6 V6 M-6 0 H6 M240 -6 V6 M234 0 H246 M0 234 V246 M-6 240 H6 M240 234 V246 M234 240 H246"
              stroke="rgba(143, 184, 255, 0.09)"
              strokeWidth="1"
              fill="none"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sc-fiducial-grid)" />
      </svg>

      {/* Layer 2: High-DPI procedural Manhattan PCB canvas */}
      <ManhattanPcbCanvas />

      {/* Layer 3: Desk-lamp copper reflection (disabled on coarse pointers via CSS) */}
      <div className="sc-copper-sheen absolute inset-0" />

      {/* Layer 4a: Scroll-coupled silicon wafer & IC die pad-ring wireframes (0.12x parallax) */}
      <div
        ref={parallaxRef}
        className="absolute inset-x-0 top-0 h-[160vh] will-change-transform"
      >
        {/* Upper-right cropped silicon wafer arc */}
        <svg
          viewBox="0 0 640 640"
          className="absolute -right-44 -top-24 h-[520px] w-[520px] text-[#8fb8ff] opacity-[0.055] sm:h-[640px] sm:w-[640px]"
          fill="none"
        >
          <circle cx="320" cy="320" r="298" stroke="currentColor" strokeWidth="1.2" />
          <circle
            cx="320"
            cy="320"
            r="268"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="6 6"
          />
          <circle cx="320" cy="320" r="218" stroke="currentColor" strokeWidth="0.8" />
          {/* Orthogonal die scribe lines inside wafer */}
          <path
            d="M120 200 H520 M120 260 H520 M120 320 H520 M120 380 H520 M120 440 H520 M200 120 V520 M260 120 V520 M320 120 V520 M380 120 V520 M440 120 V520"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <rect x="260" y="260" width="60" height="60" stroke="currentColor" strokeWidth="1" />
          <rect x="320" y="260" width="60" height="60" stroke="currentColor" strokeWidth="1" />
          <rect x="260" y="320" width="60" height="60" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* Mid-left cropped QFN / IC die pad-ring silhouette */}
        <svg
          viewBox="0 0 440 440"
          className="absolute -left-36 top-[48vh] h-[380px] w-[380px] text-[#8fb8ff] opacity-[0.05] sm:h-[460px] sm:w-[460px]"
          fill="none"
        >
          {/* Package outline with pin-1 45° chamfer */}
          <path
            d="M72 40 H400 V400 H40 V72 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Inner die cavity & core ring */}
          <rect x="130" y="130" width="180" height="180" stroke="currentColor" strokeWidth="1" />
          <rect x="165" y="165" width="110" height="110" stroke="currentColor" strokeWidth="0.8" />
          {/* Bond-pad pins around perimeter */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const pos = 100 + i * 34;
            return (
              <g key={i}>
                <rect x={pos} y="52" width="14" height="24" stroke="currentColor" strokeWidth="0.8" />
                <rect x={pos} y="364" width="14" height="24" stroke="currentColor" strokeWidth="0.8" />
                <rect x="52" y={pos} width="24" height="14" stroke="currentColor" strokeWidth="0.8" />
                <rect x="364" y={pos} width="24" height="14" stroke="currentColor" strokeWidth="0.8" />
              </g>
            );
          })}
        </svg>

        {/* Lower-right cropped wafer reticle arc */}
        <svg
          viewBox="0 0 560 560"
          className="absolute -right-40 top-[102vh] h-[440px] w-[440px] text-[#8fb8ff] opacity-[0.055] sm:h-[560px] sm:w-[560px]"
          fill="none"
        >
          <circle cx="280" cy="280" r="256" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="280" cy="280" r="196" stroke="currentColor" strokeWidth="0.8" />
          <circle
            cx="280"
            cy="280"
            r="136"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="4 8"
          />
          <path
            d="M280 24 V536 M24 280 H536"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </svg>
      </div>

      {/* Layer 4b: Whisper-quiet desktop (>1100px) left-margin pinout tick ruler */}
      <div className="fixed bottom-16 left-3.5 top-28 hidden flex-col justify-between min-[1101px]:flex">
        {RULER_TICK_GROUPS.map((ticks, groupIdx) => (
          <div key={groupIdx} className="flex flex-col items-start gap-2.5">
            <span className="h-px w-3 bg-[#8fb8ff]/25" />
            {Array.from({ length: ticks }).map((_, idx) => (
              <span
                key={idx}
                className={`h-px bg-[#8fb8ff]/20 ${idx === 1 ? "w-2" : "w-1.5"}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
