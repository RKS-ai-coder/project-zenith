"use client";

import { useEffect } from "react";
import { ArrowDownRight, X } from "lucide-react";
import type { DomainChip, DomainItem } from "@/data/domains";
import { DomainGlyph } from "./DomainVisuals";

interface DomainBriefModalProps {
  domain: DomainItem | null;
  selectedChipLabel: string | null;
  onSelectChip: (chip: DomainChip) => void;
  onExploreProjects: (domain: DomainItem) => void;
  onClose: () => void;
}

/**
 * Accessible modal displaying the selected domain's syllabus, tools,
 * prerequisites, and interactive topic chips. Closes on Escape or backdrop click.
 */
export default function DomainBriefModal({
  domain,
  selectedChipLabel,
  onSelectChip,
  onExploreProjects,
  onClose,
}: DomainBriefModalProps) {
  useEffect(() => {
    if (!domain) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [domain, onClose]);

  if (!domain) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="domain-brief-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040c18]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#8fb8ff]/22 bg-[#0b1224] text-[#f4f7fa] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1E293B] px-6 py-5 sm:px-7">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1E293B] bg-[#111827] text-[#F59E0B]">
              <DomainGlyph id={domain.id} className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono-tech text-xs tracking-[0.14em] text-[#F59E0B] uppercase">
                {domain.index} · {domain.channel} · Track Brief
              </p>
              <h3
                id="domain-brief-title"
                className="font-display mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                {domain.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close track brief"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1E293B] bg-[#111827] text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-6 sm:px-7">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {domain.description}
          </p>

          <div className="rounded-xl border border-[#1E293B] bg-[#111827] p-4">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#F59E0B] uppercase">
              Engineering Workflow
            </p>
            <p className="mt-1.5 text-sm font-medium text-white">
              {domain.brief.workflow}
            </p>
          </div>

          {/* Syllabus */}
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-slate-400 uppercase">
              Syllabus &amp; Core Modules
            </p>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
              {domain.brief.syllabus.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Prerequisites Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#1E293B] bg-[#111827]/70 p-4">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                Tools &amp; Stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {domain.brief.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-tech rounded-md border border-[#1E293B] bg-[#0B111E] px-2.5 py-1 text-xs text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#1E293B] bg-[#111827]/70 p-4">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                Prerequisites
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                {domain.brief.prerequisites.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Topics */}
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.14em] text-slate-400 uppercase">
              Track Topics
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {domain.chips.map((chip) => {
                const isActive = selectedChipLabel === chip.label;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectChip(chip)}
                    className={`font-mono-tech cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                      isActive
                        ? "border-[#F59E0B] bg-[#F59E0B] font-semibold text-[#0B111E]"
                        : "border-[#1E293B] bg-[#111827] text-slate-200 hover:border-slate-600 hover:text-white"
                    }`}
                  >
                    {chip.label} · {chip.kind}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] bg-[#070B14] px-6 py-4 sm:px-7">
          <span className="font-mono-tech text-[11px] text-slate-400">
            Press Esc to close
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E293B] bg-[#111827] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              Join Track
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreProjects(domain);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#0B111E] transition-colors hover:bg-[#FBBF24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              Explore Projects
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
