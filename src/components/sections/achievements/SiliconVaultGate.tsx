"use client";

import type { RefObject } from "react";

interface SiliconVaultGateProps {
  gateRef: RefObject<HTMLDivElement | null>;
  leftRailRef: RefObject<HTMLDivElement | null>;
  rightRailRef: RefObject<HTMLDivElement | null>;
  leftCoreRef: RefObject<HTMLDivElement | null>;
  rightCoreRef: RefObject<HTMLDivElement | null>;
  topLeftDogRef: RefObject<HTMLDivElement | null>;
  bottomLeftDogRef: RefObject<HTMLDivElement | null>;
  topRightDogRef: RefObject<HTMLDivElement | null>;
  bottomRightDogRef: RefObject<HTMLDivElement | null>;
  setDogLedRef: (index: number, el: HTMLSpanElement | null) => void;
  seamPulseRef: RefObject<HTMLDivElement | null>;
}

export default function SiliconVaultGate({
  gateRef,
  leftRailRef,
  rightRailRef,
  leftCoreRef,
  rightCoreRef,
  topLeftDogRef,
  bottomLeftDogRef,
  topRightDogRef,
  bottomRightDogRef,
  setDogLedRef,
  seamPulseRef,
}: SiliconVaultGateProps) {
  return (
    <div
      ref={gateRef}
      className="sc-vault-gate relative h-full w-screen shrink-0 overflow-hidden"
    >
      {/* Outer Matte-Obsidian Perimeter Rails (50% width each) */}
      <div ref={leftRailRef} className="sc-obsidian-rail l z-10" />
      <div ref={rightRailRef} className="sc-obsidian-rail r z-10" />

      {/* Left Inner Brushed ENIG Gold Die Core (Full-Screen Edge-to-Edge) */}
      <div ref={leftCoreRef} className="sc-gold-core l z-20">
        {/* Top & Bottom Left Perimeter Locking Dogs */}
        <div
          ref={topLeftDogRef}
          aria-hidden="true"
          className="sc-perimeter-dog right-0 top-[26px] rounded-l-md"
        >
          <span
            ref={(el) => setDogLedRef(0, el)}
            className="h-1.5 w-1.5 rounded-full bg-[#ffc93c] transition-all duration-200"
          />
        </div>

        <div
          ref={bottomLeftDogRef}
          aria-hidden="true"
          className="sc-perimeter-dog bottom-[26px] right-0 rounded-l-md"
        >
          <span
            ref={(el) => setDogLedRef(1, el)}
            className="h-1.5 w-1.5 rounded-full bg-[#ffc93c] transition-all duration-200"
          />
        </div>

        {/* Right-aligned ACHIEVE flush to center bevel */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-0.5">
          <div className="relative flex flex-col items-end text-right">
            <h2
              style={{ fontSize: "clamp(36px, 6.2vw, 94px)" }}
              className="font-display font-bold leading-[0.95] tracking-[-0.04em] text-[#0b1020] uppercase"
            >
              ACHIEVE
            </h2>
          </div>
        </div>
      </div>

      {/* Right Inner Brushed ENIG Gold Die Core (Full-Screen Edge-to-Edge) */}
      <div ref={rightCoreRef} className="sc-gold-core r z-20">
        {/* Top & Bottom Right Perimeter Locking Dogs */}
        <div
          ref={topRightDogRef}
          aria-hidden="true"
          className="sc-perimeter-dog left-0 top-[26px] rounded-r-md"
        >
          <span
            ref={(el) => setDogLedRef(2, el)}
            className="h-1.5 w-1.5 rounded-full bg-[#ffc93c] transition-all duration-200"
          />
        </div>

        <div
          ref={bottomRightDogRef}
          aria-hidden="true"
          className="sc-perimeter-dog bottom-[26px] left-0 rounded-r-md"
        >
          <span
            ref={(el) => setDogLedRef(3, el)}
            className="h-1.5 w-1.5 rounded-full bg-[#ffc93c] transition-all duration-200"
          />
        </div>

        {/* Left-aligned MENTS flush to center bevel on exact baseline */}
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-0.5">
          <div className="relative flex flex-col items-start text-left">
            <h2
              style={{ fontSize: "clamp(36px, 6.2vw, 94px)" }}
              className="font-display font-bold leading-[0.95] tracking-[-0.04em] text-[#0b1020] uppercase"
            >
              MENTS
            </h2>
          </div>
        </div>
      </div>

      {/* Stage 1: Bevel Seam Electrical Continuity Pulse (6px x 90px) */}
      <div
        ref={seamPulseRef}
        aria-hidden="true"
        style={{ opacity: 0, transform: "translate3d(-50%, -100px, 0)" }}
        className="pointer-events-none absolute left-1/2 top-0 z-30 h-[90px] w-[6px] rounded-full bg-gradient-to-b from-[#4a73ff] via-[#ffffff] to-[#8fb8ff] shadow-[0_0_18px_2px_rgba(74,115,255,0.85)]"
      />
    </div>
  );
}
