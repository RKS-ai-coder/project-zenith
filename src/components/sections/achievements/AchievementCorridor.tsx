"use client";

import type { RefObject } from "react";
import { ACHIEVEMENTS, type AchievementItem, type AchievementTheme } from "@/data/achievements";
import { AchievementWatermarkSvg } from "./AchievementArtwork";

const THEME_STYLES: Record<
  AchievementTheme,
  {
    card: string;
    frame: string;
    badge: string;
    subtitle: string;
    desc: string;
    watermark: string;
  }
> = {
  cobalt: {
    card: "bg-[#2f5bff] text-white border border-[#8fb8ff]/35 shadow-[0_28px_72px_rgba(8,12,23,0.7)]",
    frame: "border-white/20 bg-[#131a30]/55 text-[#f4f7fa]/75",
    badge: "bg-[#080c17]/35 text-[#ffc93c] border border-white/15",
    subtitle: "text-[#dbe8ff]",
    desc: "text-[#eef4ff]/85",
    watermark: "text-white/20",
  },
  gold: {
    card: "bg-[#ffc93c] text-[#0b1020] border border-[#ffe28a]/70 shadow-[0_28px_72px_rgba(8,12,23,0.7)]",
    frame: "border-[#0b1020]/15 bg-[#0b1020]/10 text-[#0b1020]/70",
    badge: "bg-[#0b1020] text-[#ffc93c]",
    subtitle: "text-[#12214f]",
    desc: "text-[#0b1020]/82",
    watermark: "text-[#0b1020]/18",
  },
  mist: {
    card: "bg-[#f1f5ff] text-[#0b1020] border border-[#8fb8ff]/45 shadow-[0_28px_72px_rgba(8,12,23,0.7)]",
    frame: "border-[#12214f]/15 bg-[#12214f]/[0.07] text-[#12214f]/70",
    badge: "bg-[#12214f] text-[#f4f7fa]",
    subtitle: "text-[#2f5bff]",
    desc: "text-[#131a30]/80",
    watermark: "text-[#2f5bff]/20",
  },
};

export function AchievementCardInner({ item }: { item: AchievementItem }) {
  const style = THEME_STYLES[item.theme];

  return (
    <div className="flex h-full flex-col">
      {/* Top mono row */}
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
        <span className={`rounded-full px-3 py-1 ${style.badge}`}>
          {item.code}
        </span>
        <span className="opacity-80">[{item.year}]</span>
      </div>

      {/* Media / Certificate frame */}
      <div
        className={`relative my-3.5 flex h-40 shrink-0 items-center justify-center overflow-hidden rounded-[16px] border p-4 sm:my-4 sm:h-48 ${style.frame}`}
      >
        <div aria-hidden="true" className="sc-awd-sheen pointer-events-none absolute inset-0" />
        <AchievementWatermarkSvg
          type={item.watermark}
          className={`pointer-events-none h-24 w-36 ${style.watermark}`}
        />
        <span className="absolute bottom-2.5 right-3 font-mono text-[10px] tracking-[0.12em] uppercase opacity-75">
          [Photo or certificate]
        </span>
      </div>

      {/* Title, competition subtitle & description */}
      <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.02em] sm:text-2xl">
        {item.title}
      </h3>
      <p
        className={`mt-1 font-mono text-[11px] font-medium tracking-[0.06em] uppercase ${style.subtitle}`}
      >
        {item.subtitle}
      </p>
      <p className={`mt-2 line-clamp-2 text-xs leading-relaxed sm:text-sm ${style.desc}`}>
        {item.description}
      </p>
    </div>
  );
}

interface AchievementCorridorProps {
  corridorRef: RefObject<HTMLDivElement | null>;
  ceilingRef: RefObject<HTMLDivElement | null>;
  floorRef: RefObject<HTMLDivElement | null>;
  cardRefs: RefObject<(HTMLElement | null)[]>;
  dotRefs: RefObject<(HTMLButtonElement | null)[]>;
  counterRef: RefObject<HTMLSpanElement | null>;
  controlsRef: RefObject<HTMLDivElement | null>;
  onSelectAchievement: (index: number) => void;
}

export default function AchievementCorridor({
  corridorRef,
  ceilingRef,
  floorRef,
  cardRefs,
  dotRefs,
  counterRef,
  controlsRef,
  onSelectAchievement,
}: AchievementCorridorProps) {
  return (
    <div
      ref={corridorRef}
      style={{ opacity: 0, pointerEvents: "none" }}
      className="sc-corridor-tunnel absolute inset-0 z-10 overflow-hidden bg-[linear-gradient(180deg,#080c17_0%,#12214f_50%,#080c17_100%)]"
    >
      {/* Radial cobalt vanishing-point glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(74,115,255,0.34)_0%,rgba(47,91,255,0.14)_28%,transparent_66%)]"
      />

      {/* 4 corner perspective trace lines converging to (50%, 48%) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g stroke="rgba(143, 184, 255, 0.16)" strokeWidth="0.18" fill="none">
          <line x1="0" y1="0" x2="50" y2="48" />
          <line x1="100" y1="0" x2="50" y2="48" />
          <line x1="0" y1="100" x2="50" y2="48" />
          <line x1="100" y1="100" x2="50" y2="48" />
        </g>
      </svg>

      {/* Perspective Ceiling & Floor Grids */}
      <div aria-hidden="true" className="sc-corridor-stage pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={ceilingRef} className="sc-corridor-plane sc-corridor-ceiling" />
        <div ref={floorRef} className="sc-corridor-plane sc-corridor-floor" />
      </div>

      {/* 3D Perspective Cards Stage */}
      <div className="sc-corridor-stage pointer-events-none absolute inset-0">
        {ACHIEVEMENTS.map((item, idx) => (
          <article
            key={item.id}
            ref={(el) => {
              if (cardRefs.current) cardRefs.current[idx] = el;
            }}
            style={{ transform: "translate3d(-50%, -50%, 0)" }}
            className={`absolute left-1/2 top-[53%] w-[86vw] max-w-[440px] rounded-[24px] p-5 will-change-transform sm:w-[min(76vw,460px)] sm:p-6 ${THEME_STYLES[item.theme].card}`}
          >
            <AchievementCardInner item={item} />
          </article>
        ))}
      </div>

      {/* Bottom Floating Glass Progress Pill */}
      <div
        ref={controlsRef}
        className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3.5 rounded-full border border-[#8fb8ff]/22 bg-[#0b1020]/75 px-4 py-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-8"
      >
        <div className="flex items-center gap-1.5" role="group" aria-label="Jump to achievement">
          {ACHIEVEMENTS.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => {
                if (dotRefs.current) dotRefs.current[idx] = el;
              }}
              type="button"
              aria-label={`View ${item.code}: ${item.title}`}
              onClick={() => onSelectAchievement(idx)}
              style={{ width: idx === 0 ? "28px" : "8px" }}
              className={`sc-vault-btn h-2 cursor-pointer rounded-full transition-colors duration-200 ${
                idx === 0 ? "bg-[#ffc93c]" : "bg-[#8fb8ff]/35 hover:bg-[#8fb8ff]/65"
              }`}
            />
          ))}
        </div>

        <span
          ref={counterRef}
          className="border-l border-[#8fb8ff]/20 pl-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[#f4f7fa] tabular-nums"
        >
          01 / {String(ACHIEVEMENTS.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
