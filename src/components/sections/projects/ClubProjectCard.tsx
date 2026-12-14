import type { CSSProperties } from "react";
import type { ClubProject } from "@/data/projects";
import { ClubGlyphSvg, TelemetryWaveform } from "./ProjectArtwork";

interface ClubProjectCardProps {
  project: ClubProject;
  index: number;
}

export default function ClubProjectCard({ project, index }: ClubProjectCardProps) {
  return (
    <div
      data-reveal-item=""
      className="sc-reveal h-full"
      style={{ "--sc-reveal-delay": `${index * 70}ms` } as CSSProperties}
    >
      <article
        tabIndex={0}
        data-tilt-max="6"
        className="sc-tilt-card sc-club-card group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#8fb8ff]/40 bg-[#eef4ff] p-5 text-[#080c17] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] sm:p-6"
      >
        <div aria-hidden="true" className="sc-sheen sc-sheen-pale" />

        <div className="relative z-10 flex h-full flex-col">
          {/* Header row: navy pill + right-aligned domain label */}
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex shrink-0 items-center rounded-full bg-[#12214f] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-[#f4f7fa] uppercase">
              {project.pill}
            </span>
            <span className="text-right font-mono text-[11px] font-medium leading-snug tracking-[0.01em] text-[#2449cc]">
              {project.domain}
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="mt-4 font-display text-[1.25rem] font-bold leading-[1.24] tracking-[-0.018em] text-[#0b1020]">
            {project.title}
          </h3>

          <p className="mt-2.5 font-sans text-[13.5px] leading-[1.6] text-[#33405f]">
            {project.description}
          </p>

          {/* Bottom-right subtle schematic glyph + oscilloscope telemetry footer */}
          <div className="mt-auto pt-3">
            <div className="relative flex justify-end pb-1">
              <div className="sc-glyph pointer-events-none text-[#2f5bff]/[0.16]">
                <ClubGlyphSvg type={project.glyph} />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#12214f]/10 pt-3">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#2f5bff]"
                />
                <span className="font-mono text-[11px] font-medium tracking-[0.05em] text-[#33405f]">
                  {project.telemetry}
                </span>
              </div>

              <TelemetryWaveform type={project.glyph} />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
