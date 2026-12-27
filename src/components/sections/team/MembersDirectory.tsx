"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Search } from "lucide-react";
import {
  COHORT_GROUPS,
  type BranchCode,
  type ExecutiveMember,
  type RosterMember,
  type YearKey,
} from "@/data/team";
import MemberDrawer from "./MemberDrawer";
import { LinkedInIcon } from "./TeamIcons";
import "./cohortMembers.css";

type BranchFilter = "ALL" | BranchCode;

const BRANCH_OPTIONS: readonly {
  code: BranchFilter;
  label: string;
  dotColor?: string;
}[] = [
  { code: "ALL", label: "ALL" },
  { code: "EC", label: "EC", dotColor: "#ffc93c" },
  { code: "EE", label: "EE", dotColor: "#8fb8ff" },
  { code: "EI", label: "EI", dotColor: "#6ee7d8" },
];

const BRANCH_COLOR: Record<BranchCode, string> = {
  EC: "#ffc93c",
  EE: "#8fb8ff",
  EI: "#6ee7d8",
};

interface MembersDirectoryProps {
  onOpenExecutive: (member: ExecutiveMember, triggerEl: HTMLElement) => void;
}

function MemberMosaicCard({
  member,
  onSelect,
}: {
  member: RosterMember;
  onSelect: (member: RosterMember, triggerEl: HTMLElement) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImg = Boolean(member.photo) && !imgFailed;
  const branchColor = BRANCH_COLOR[member.branch];

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if ((e.target as HTMLElement).closest("[data-card-linkedin]")) return;
    e.preventDefault();
    onSelect(member, e.currentTarget);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View profile for ${member.name}`}
      style={{ "--bc": branchColor } as CSSProperties}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-card-linkedin]")) return;
        onSelect(member, e.currentTarget);
      }}
      onKeyDown={handleKeyDown}
      className="p-card group"
    >
      {showImg ? (
        <>
          <div className="p-portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={member.photo}
              alt={member.name}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />

            <span className="absolute left-2 top-2 z-10 rounded-md border border-[#8fb8ff]/24 bg-[#070b16]/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#dbe4ff] backdrop-blur-xs">
              {member.indexLabel}
            </span>

            <span className="absolute right-2 top-2 z-10 rounded-full border border-[#8fb8ff]/32 bg-[#070b16]/65 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f5f7fc] uppercase backdrop-blur-xs">
              {member.branch}
            </span>

            {member.ebMember && (
              <span className="absolute bottom-2 left-2 z-10 rounded-full bg-[#ffc93c] px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.08em] text-[#070b16] uppercase shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
                EB
              </span>
            )}
          </div>

          <div className="p-body">
            <div className="min-w-0 flex-1">
              <div className="p-name">{member.name}</div>
            </div>

            <a
              data-card-linkedin=""
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn`}
              onClick={(e) => e.stopPropagation()}
              className="p-linkedin-btn"
            >
              <LinkedInIcon size={14} />
            </a>
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col justify-between p-4">
          {/* Top badges row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="rounded-md border border-[#8fb8ff]/24 bg-[#070b16]/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#dbe4ff]">
                {member.indexLabel}
              </span>
              {member.ebMember && (
                <span className="rounded-full bg-[#ffc93c] px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.08em] text-[#070b16] uppercase">
                  EB
                </span>
              )}
            </div>

            <span className="rounded-full border border-[#8fb8ff]/32 bg-[#070b16]/65 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f5f7fc] uppercase">
              {member.branch}
            </span>
          </div>

          {/* Bottom info + LinkedIn */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="p-name">{member.name}</div>
            </div>

            <a
              data-card-linkedin=""
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn`}
              onClick={(e) => e.stopPropagation()}
              className="p-linkedin-btn"
            >
              <LinkedInIcon size={14} />
            </a>
          </div>
        </div>
      )}

      {/* Hover lithography scanline sweep & corner reticle brackets */}
      <span aria-hidden="true" className="p-scanline" />
      <span aria-hidden="true" className="p-reticle p-reticle-tl" />
      <span aria-hidden="true" className="p-reticle p-reticle-tr" />
      <span aria-hidden="true" className="p-reticle p-reticle-bl" />
      <span aria-hidden="true" className="p-reticle p-reticle-br" />
    </article>
  );
}

export default function MembersDirectory({
  onOpenExecutive,
}: MembersDirectoryProps) {
  const [query, setQuery] = useState("");
  const [branchFilter, setBranchFilter] = useState<BranchFilter>("ALL");
  const [activeYear, setActiveYear] = useState<YearKey>("3rd");
  const [page, setPage] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const [selectedRegular, setSelectedRegular] = useState<RosterMember | null>(
    null,
  );
  const regularTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1020px)");
    const sync = () => setIsCompactViewport(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const perPage = isCompactViewport ? 6 : 8;

  const { visibleCohorts, totalActive } = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = COHORT_GROUPS.map((group) => {
      const members = group.members.filter((m) => {
        if (branchFilter !== "ALL" && m.branch !== branchFilter) return false;
        if (q && !m.name.toLowerCase().includes(q)) return false;
        return true;
      });
      return { ...group, members };
    }).filter((group) => group.members.length > 0);

    const total = filtered.reduce((sum, g) => sum + g.members.length, 0);
    return { visibleCohorts: filtered, totalActive: total };
  }, [query, branchFilter]);

  const effectiveYear: YearKey | null = useMemo(() => {
    if (visibleCohorts.length === 0) return null;
    return visibleCohorts.some((c) => c.key === activeYear)
      ? activeYear
      : visibleCohorts[0].key;
  }, [visibleCohorts, activeYear]);

  const handleSelectMember = useCallback(
    (member: RosterMember, triggerEl: HTMLElement) => {
      if (member.ebMember) {
        onOpenExecutive(member.ebMember, triggerEl);
        return;
      }
      regularTriggerRef.current = triggerEl;
      setSelectedRegular(member);
    },
    [onOpenExecutive],
  );

  const handleCloseRegularDrawer = useCallback(() => {
    setSelectedRegular(null);
    const trigger = regularTriggerRef.current;
    if (trigger && typeof trigger.focus === "function") {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  return (
    <div id="members" className="scroll-mt-24 pt-14">
      {/* Section 02 Header */}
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

      {/* Outer Console Shell */}
      <div className="roster-shell">
        {/* Compact Filter Strip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[220px] flex-[1_1_280px] max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa7c7]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Search 64 members..."
              aria-label="Search current members"
              className="h-10 w-full rounded-xl border border-[#8fb8ff]/20 bg-[#070b16]/85 pl-10 pr-3.5 font-sans text-sm text-[#f5f7fc] placeholder:text-[#9aa7c7]/75 transition-colors focus:border-[#ffc93c] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by branch"
            className="flex flex-wrap items-center gap-2"
          >
            {BRANCH_OPTIONS.map((opt) => {
              const active = branchFilter === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setBranchFilter(opt.code);
                    setPage(0);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                    active
                      ? "border-[#ffc93c] bg-[#ffc93c] text-[#0b1020]"
                      : "border-[#8fb8ff]/20 bg-[#070b16]/70 text-[#dbe4ff] hover:border-[#8fb8ff]/45"
                  }`}
                >
                  {opt.dotColor && (
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: active ? "#0b1020" : opt.dotColor,
                      }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                  )}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cohort Blade Accordion Rack or Empty State */}
        {visibleCohorts.length === 0 ? (
          <div className="flex min-h-[220px] items-center justify-center rounded-[20px] border border-dashed border-[#8fb8ff]/22 bg-[#070b16]/60 p-8 text-center font-mono text-sm text-[#9aa7c7]">
            No matching members found.
          </div>
        ) : (
          <div className="accordion-rack">
            {visibleCohorts.map((cohort) => {
              const isOpen = cohort.key === effectiveYear;
              const totalCount = cohort.members.length;
              const totalPages = Math.max(1, Math.ceil(totalCount / perPage));
              const currentPage = isOpen ? Math.min(page, totalPages - 1) : 0;
              const sliceStart = currentPage * perPage;
              const visibleMembers = cohort.members.slice(
                sliceStart,
                sliceStart + perPage,
              );

              return (
                <div
                  key={cohort.key}
                  className={`cohort-blade ${isOpen ? "is-open" : ""}`}
                >
                  {isOpen ? (
                    <div
                      tabIndex={-1}
                      onKeyDown={(e) => {
                        if (totalPages <= 1) return;
                        if (e.key === "ArrowRight") {
                          e.preventDefault();
                          setPage((p) => (p + 1) % totalPages);
                        } else if (e.key === "ArrowLeft") {
                          e.preventDefault();
                          setPage((p) => (p - 1 + totalPages) % totalPages);
                        }
                      }}
                      className="c-body focus:outline-none"
                    >
                      {/* Blade Top Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <h4 className="font-display text-lg font-bold tracking-[-0.02em] text-[#f5f7fc] sm:text-xl">
                            {cohort.heading}
                          </h4>
                          <span className="inline-flex items-center justify-center rounded-full border border-[#ffc93c]/45 bg-[#ffc93c]/14 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#ffc93c]">
                            {totalCount}
                          </span>
                        </div>

                        {totalPages > 1 ? (
                          <div
                            role="group"
                            aria-label={`${cohort.heading} pages`}
                            className="flex items-center gap-1.5"
                          >
                            {Array.from({ length: totalPages }).map(
                              (_, idx) => {
                                const activePage = idx === currentPage;
                                const label = String(idx + 1).padStart(2, "0");
                                return (
                                  <button
                                    key={label}
                                    type="button"
                                    aria-current={
                                      activePage ? "page" : undefined
                                    }
                                    onClick={() => setPage(idx)}
                                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                                      activePage
                                        ? "border border-[#ffc93c]/48 bg-[#ffc93c]/14 text-[#ffc93c]"
                                        : "border border-[#8fb8ff]/18 bg-[#070b16]/75 text-[#9aa7c7] hover:border-[#8fb8ff]/40 hover:text-[#dbe4ff]"
                                    }`}
                                  >
                                    {label}
                                  </button>
                                );
                              },
                            )}
                          </div>
                        ) : (
                          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#9aa7c7] uppercase">
                            ALL {totalCount} SHOWN
                          </span>
                        )}
                      </div>

                      {/* 5×2 Portrait Mosaic */}
                      <div className="c-mosaic">
                        {visibleMembers.map((member) => (
                          <MemberMosaicCard
                            key={member.id}
                            member={member}
                            onSelect={handleSelectMember}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-expanded="false"
                      aria-label={`Expand ${cohort.heading} (${totalCount} members)`}
                      onClick={() => {
                        setActiveYear(cohort.key);
                        setPage(0);
                      }}
                      className="c-spine"
                    >
                      <span className="c-spine-count">{totalCount}</span>
                      <span className="c-spine-label">{cohort.spineLabel}</span>
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#8fb8ff]/35" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Regular Member Quick-View Drawer */}
      <MemberDrawer
        member={selectedRegular}
        onClose={handleCloseRegularDrawer}
      />
    </div>
  );
}
