"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { DOMAINS, type DomainId } from "@/data/domains";

export default function Projects() {
  const [activeDomainId, setActiveDomainId] = useState<DomainId | null>(null);

  useEffect(() => {
    const handleFilter = (event: Event) => {
      const custom = event as CustomEvent<{ domainId?: DomainId }>;
      if (custom.detail?.domainId) {
        setActiveDomainId(custom.detail.domainId);
      }
    };

    window.addEventListener("sc:filter-projects", handleFilter);
    return () => window.removeEventListener("sc:filter-projects", handleFilter);
  }, []);

  const activeDomain = DOMAINS.find((d) => d.id === activeDomainId) ?? null;

  return (
    <section
      id="projects"
      className="sc-dot-grid relative scroll-mt-20 border-t border-white/10 bg-[#040c18] py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="03"
          eyebrow="PROJECTS"
          title="Featured builds"
          description="Section ready for content — populate src/data/projects.ts and update src/components/sections/Projects.tsx."
        />

        {activeDomain && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F59E0B]/40 bg-[#0B111E] px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech rounded bg-[#F59E0B]/15 px-2 py-0.5 text-[11px] font-semibold text-[#F59E0B] uppercase">
                Pre-filtered · {activeDomain.channel}
              </span>
              <span className="text-slate-200">
                Showing track scope for{" "}
                <strong className="text-white">{activeDomain.name}</strong> (
                {activeDomain.chips
                  .filter((c) => c.kind === "Project")
                  .map((c) => c.label)
                  .join(", ")}
                )
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveDomainId(null)}
              className="font-mono-tech inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#1E293B] bg-[#111827] px-2.5 py-1 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
            >
              <X className="h-3 w-3" />
              Show all
            </button>
          </div>
        )}

        <div className="rounded-3xl border border-dashed border-white/15 bg-[#09182c]/45 p-8 text-sm text-[#b8c2dc] sm:p-10">
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#7BC4FA] uppercase">
            SECTION SLOT · #projects
          </p>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Add hardware &amp; silicon project cards, schematics, repositories,
            and filter tags here using{" "}
            <code className="font-mono-tech text-white">src/data/projects.ts</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
