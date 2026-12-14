import type { CSSProperties } from "react";
import type { FlagshipProject } from "@/data/projects";
import { FlagshipWatermarkSvg } from "./ProjectArtwork";

interface FlagshipCardProps {
  project: FlagshipProject;
  index: number;
}

export default function FlagshipCard({ project, index }: FlagshipCardProps) {
  const isYellow = project.theme === "yellow";

  return (
    <div
      data-reveal-item=""
      className="sc-reveal h-full"
      style={{ "--sc-reveal-delay": `${index * 70}ms` } as CSSProperties}
    >
      <article
        tabIndex={0}
        data-tilt-max="4"
        className={`sc-tilt-card sc-flagship-card group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[28px] border p-7 sm:p-9 ${
          isYellow
            ? "border-[#ffe28a]/70 bg-[#ffc93c] text-[#080c17]"
            : "border-[#4a73ff]/45 bg-[linear-gradient(145deg,#183075,#0f1d4a)] text-[#ffffff]"
        }`}
      >
        <div
          aria-hidden="true"
          className={`sc-sheen ${isYellow ? "sc-sheen-yellow" : "sc-sheen-ink"}`}
        />

        <div className="relative z-10 flex h-full flex-col">
          {/* Top metadata row: pill on left, domain + live status dot on right */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase ${
                isYellow
                  ? "bg-[#0b1020] text-[#ffc93c]"
                  : "bg-[#ffc93c] text-[#0b1020]"
              }`}
            >
              {project.pill}
            </span>

            <div className="flex items-center gap-2.5">
              <span
                className={`font-mono text-xs font-normal tracking-[0.02em] ${
                  isYellow ? "text-[#12214f]" : "text-[#f4f7fa]/80"
                }`}
              >
                {project.domain}
              </span>
              <span
                aria-hidden="true"
                className={`sc-status-dot h-2 w-2 rounded-full ${
                  isYellow
                    ? "bg-[#2449cc]/45 ring-4 ring-[#2449cc]/15"
                    : "bg-[#ffc93c]/90 ring-4 ring-[#ffc93c]/20"
                }`}
              />
            </div>
          </div>

          {/* Title & Copy */}
          <h3 className="mt-7 max-w-[14ch] font-display text-[2rem] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[2.25rem]">
            {project.title}
          </h3>

          <p
            className={`mt-4 max-w-[39ch] font-sans text-[14.5px] leading-[1.68] ${
              isYellow ? "text-[#0b1020]/85" : "text-[#f4f7fa]/80"
            }`}
          >
            {project.description}
          </p>

          {/* Expanding bottom accent bar */}
          <div className="mt-auto pt-10">
            <div
              aria-hidden="true"
              className={`sc-accent-bar h-[3px] w-full rounded-full ${
                isYellow ? "bg-[#0b1020]/30" : "bg-[#ffffff]/25"
              }`}
            />
          </div>
        </div>

        {/* Bottom-right schematic watermark */}
        <div
          aria-hidden="true"
          className={`sc-watermark pointer-events-none absolute -bottom-4 right-3 h-44 w-52 ${
            isYellow ? "text-[#0b1020]/[0.16]" : "text-[#ffffff]/[0.15]"
          }`}
        >
          <FlagshipWatermarkSvg type={project.watermark} />
        </div>
      </article>
    </div>
  );
}
