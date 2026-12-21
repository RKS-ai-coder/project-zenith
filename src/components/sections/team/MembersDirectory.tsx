"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  BRANCH_META,
  DIRECTORY_YEARS,
  type BranchCode,
  type YearKey,
} from "@/data/team";
import { LinkedInIcon } from "./TeamIcons";

type YearFilter = "ALL" | YearKey;
type BranchFilter = "ALL" | BranchCode;

const YEAR_OPTIONS: { value: YearFilter; label: string }[] = [
  { value: "ALL", label: "All Years" },
  { value: "4th", label: "4th Years" },
  { value: "3rd", label: "3rd Years" },
  { value: "2nd", label: "2nd Years" },
];

const BRANCH_OPTIONS: BranchFilter[] = ["ALL", "EC", "EE", "EI"];
const BRANCH_ORDER: BranchCode[] = ["EC", "EE", "EI"];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function MembersDirectory() {
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState<YearFilter>("ALL");
  const [branchFilter, setBranchFilter] = useState<BranchFilter>("ALL");

  const { filteredYears, totalActive } = useMemo(() => {
    const q = query.trim().toLowerCase();

    const groups = DIRECTORY_YEARS.filter(
      (group) => yearFilter === "ALL" || group.key === yearFilter,
    )
      .map((group) => {
        const branchCards = BRANCH_ORDER.filter(
          (code) => branchFilter === "ALL" || code === branchFilter,
        )
          .map((code) => {
            const members = (group.branches[code] || []).filter((name) =>
              q ? name.toLowerCase().includes(q) : true,
            );
            return { code, members };
          })
          .filter((card) => card.members.length > 0);

        const yearTotal = branchCards.reduce(
          (sum, card) => sum + card.members.length,
          0,
        );

        return {
          ...group,
          yearTotal,
          branchCards,
        };
      })
      .filter((group) => group.yearTotal > 0);

    const total = groups.reduce((sum, group) => sum + group.yearTotal, 0);

    return { filteredYears: groups, totalActive: total };
  }, [query, yearFilter, branchFilter]);

  return (
    <div id="members" className="scroll-mt-24 pt-14">
      {/* Section 02 Sub-Header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#8fb8ff]/14 pb-4">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex items-center justify-center rounded-full bg-[#ffc93c] px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-[#070b16]">
            02
          </span>
          <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#f5f7fc] sm:text-3xl">
            Current Members
          </h3>
        </div>

        <div
          aria-live="polite"
          className="font-mono text-xs font-medium tracking-[0.1em] text-[#9aa7c7] uppercase"
        >
          {totalActive} {totalActive === 1 ? "ACTIVE MEMBER" : "ACTIVE MEMBERS"}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3 rounded-[18px] border border-[#8fb8ff]/14 bg-[#0c1224]/95 p-4">
        <div className="relative min-w-[200px] flex-[1_1_240px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa7c7]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search member name..."
            aria-label="Search member name"
            className="h-[38px] w-full rounded-[10px] border border-[#8fb8ff]/14 bg-[#111932] pr-3.5 pl-9 text-[13.5px] text-[#f5f7fc] placeholder:text-[#9aa7c7] focus:border-[#ffc93c]/65 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by year"
          className="flex flex-wrap items-center gap-1.5"
        >
          {YEAR_OPTIONS.map((opt) => {
            const active = yearFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setYearFilter(opt.value)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                  active
                    ? "border-[#ffc93c] bg-[#ffc93c] font-semibold text-[#070b16]"
                    : "border-[#8fb8ff]/14 bg-transparent text-[#9aa7c7] hover:border-[#8fb8ff]/28 hover:text-[#f5f7fc]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="mx-1 hidden h-6 w-px bg-[#8fb8ff]/28 sm:inline-block"
        />

        <div
          role="group"
          aria-label="Filter by branch"
          className="flex flex-wrap items-center gap-1.5"
        >
          {BRANCH_OPTIONS.map((code) => {
            const active = branchFilter === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                onClick={() => setBranchFilter(code)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                  active
                    ? "border-[#ffc93c] bg-[#ffc93c] font-semibold text-[#070b16]"
                    : "border-[#8fb8ff]/14 bg-transparent text-[#9aa7c7] hover:border-[#8fb8ff]/28 hover:text-[#f5f7fc]"
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Directory */}
      {filteredYears.length === 0 ? (
        <div className="rounded-[18px] border border-dashed border-[#8fb8ff]/28 bg-[#0c1224]/95 px-6 py-10 text-center font-mono text-[13px] tracking-[0.06em] text-[#9aa7c7]">
          No matching members found.
        </div>
      ) : (
        <div className="flex flex-col gap-9">
          {filteredYears.map((group) => (
            <div key={group.key}>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-l-[3px] border-[#ffc93c] pl-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#ffc93c]/30 bg-[#ffc93c]/14 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#ffc93c] uppercase">
                    {group.subsection}
                  </span>
                  <h4 className="font-display text-xl font-bold tracking-[-0.02em] text-[#f5f7fc]">
                    {group.heading}
                  </h4>
                </div>

                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#9aa7c7] uppercase">
                  {group.yearTotal} {group.yearTotal === 1 ? "MEMBER" : "MEMBERS"}
                </span>
              </div>

              <div className="grid grid-cols-1 items-start gap-4 min-[681px]:grid-cols-2 min-[1021px]:grid-cols-3">
                {group.branchCards.map(({ code, members }) => {
                  const meta = BRANCH_META[code];
                  return (
                    <article
                      key={code}
                      className="rounded-[18px] border border-[#8fb8ff]/14 bg-[#0c1224]/95 p-4"
                    >
                      <div className="mb-2.5 flex items-center justify-between gap-2.5 border-b border-[#8fb8ff]/14 pb-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`shrink-0 rounded-[7px] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#070b16] ${
                              meta.isGold ? "bg-[#ffc93c]" : "bg-[#8fb8ff]"
                            }`}
                          >
                            {code}
                          </span>
                          <span className="truncate font-display text-[14.5px] font-semibold text-[#f5f7fc]">
                            {meta.title}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] font-medium text-[#9aa7c7]">
                          {members.length}
                        </span>
                      </div>

                      <ul className="m-0 flex list-none flex-col gap-1 p-0">
                        {members.map((name, idx) => {
                          const rowIndex = `#${String(idx + 1).padStart(2, "0")}`;
                          const liUrl = `https://www.linkedin.com/in/${slugify(name)}`;
                          return (
                            <li
                              key={name}
                              className="flex items-center justify-between gap-2.5 rounded-[10px] px-2 py-1.5 transition-colors hover:bg-[#8fb8ff]/[0.06]"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="w-[26px] shrink-0 font-mono text-[11px] font-medium text-[#9aa7c7]">
                                  {rowIndex}
                                </span>
                                <span className="truncate text-[13.5px] font-medium text-[#dbe4ff]">
                                  {name}
                                </span>
                              </div>

                              <a
                                href={liUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} LinkedIn`}
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#8fb8ff]/14 bg-[#111932] text-[#9aa7c7] transition-colors hover:border-[#ffc93c] hover:bg-[#ffc93c] hover:text-[#070b16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
                              >
                                <LinkedInIcon size={13} />
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
