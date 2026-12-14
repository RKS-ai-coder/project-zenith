"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Loader2,
  Pause,
  Play,
  Undo2,
  X,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  DOMAINS,
  type ChannelNumber,
  type DomainChip,
  type DomainItem,
} from "@/data/domains";
import DomainBriefModal from "./DomainBriefModal";
import { DomainGlyph, DomainWaveform } from "./DomainVisuals";

const TONE_STYLES = {
  vlsi: {
    card: "bg-[#0b1020] text-white",
    chip: "bg-white/14 text-white hover:bg-white/25",
    chipActive: "bg-[#ffc93c] text-[#0b1020] font-semibold ring-2 ring-white",
    orbitAngle: -45,
  },
  analog: {
    card: "bg-[#ffc93c] text-[#0b1020]",
    chip: "bg-[#0b1020]/90 text-white hover:bg-[#0b1020]",
    chipActive: "bg-white text-[#0b1020] font-semibold ring-2 ring-[#0b1020]",
    orbitAngle: 45,
  },
  embedded: {
    card: "bg-[#ff9f1c] text-[#0b1020]",
    chip: "bg-[#0b1020]/90 text-white hover:bg-[#0b1020]",
    chipActive: "bg-white text-[#0b1020] font-semibold ring-2 ring-[#0b1020]",
    orbitAngle: 225,
  },
  power: {
    card: "bg-[#12214f] text-white",
    chip: "bg-white/14 text-white hover:bg-white/25",
    chipActive: "bg-[#ffc93c] text-[#0b1020] font-semibold ring-2 ring-white",
    orbitAngle: 135,
  },
} as const;

interface SelectedChipState {
  channel: ChannelNumber;
  chip: DomainChip;
}

interface ToastState {
  message: string;
  tone: "neutral" | "error";
  undoChip?: SelectedChipState;
}

export default function Domains() {
  const [activeChannel, setActiveChannel] = useState<ChannelNumber>(1);
  const [hoveredChannel, setHoveredChannel] = useState<ChannelNumber | null>(
    null
  );
  const [selectedChip, setSelectedChip] = useState<SelectedChipState | null>(
    null
  );
  const [isRunning, setIsRunning] = useState(true);
  const [isCopying, setIsCopying] = useState(false);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const [briefChannel, setBriefChannel] = useState<ChannelNumber | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((next: ToastState) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(next);
    toastTimerRef.current = setTimeout(() => setToast(null), 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Escape closes active chip drawer when modal is closed
  useEffect(() => {
    if (briefChannel !== null || !selectedChip) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedChip(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [briefChannel, selectedChip]);

  const activeDomain =
    DOMAINS.find((d) => d.channelNumber === activeChannel) ?? DOMAINS[0];

  // Hovering previews the central hub & card highlight without overriding a locked chip
  const displayChannel = selectedChip
    ? activeChannel
    : (hoveredChannel ?? activeChannel);
  const displayDomain =
    DOMAINS.find((d) => d.channelNumber === displayChannel) ?? activeDomain;

  const activeChipInfo =
    selectedChip && selectedChip.channel === activeDomain.channelNumber
      ? selectedChip.chip
      : null;

  const briefDomain =
    briefChannel !== null
      ? (DOMAINS.find((d) => d.channelNumber === briefChannel) ?? null)
      : null;

  const selectChannel = (ch: ChannelNumber) => {
    setActiveChannel(ch);
    if (selectedChip && selectedChip.channel !== ch) {
      setSelectedChip(null);
    }
  };

  const handleChipClick = (ch: ChannelNumber, chip: DomainChip) => {
    const isSame =
      selectedChip?.channel === ch && selectedChip.chip.label === chip.label;
    setActiveChannel(ch);
    setSelectedChip(isSame ? null : { channel: ch, chip });
  };

  const handleClearChip = () => {
    if (!selectedChip) return;
    const undoChip = selectedChip;
    setSelectedChip(null);
    showToast({
      message: `Cleared "${undoChip.chip.label}" selection.`,
      tone: "neutral",
      undoChip,
    });
  };

  const handleUndoClear = () => {
    if (!toast?.undoChip) return;
    const { channel, chip } = toast.undoChip;
    setActiveChannel(channel);
    setSelectedChip({ channel, chip });
    setToast(null);
  };

  const handleCopyDeepLink = async () => {
    if (isCopying) return;
    setIsCopying(true);

    try {
      const shareUrl = `${window.location.origin}/#domains`;

      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(shareUrl);
      setCopiedRecently(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedRecently(false), 2000);
    } catch {
      showToast({
        message: "Clipboard unavailable — copy the URL from your address bar.",
        tone: "error",
      });
    } finally {
      setIsCopying(false);
    }
  };

  const handleExploreProjects = (domain: DomainItem) => {
    window.dispatchEvent(
      new CustomEvent("sc:filter-projects", {
        detail: { domainId: domain.id },
      })
    );

    const targetId =
      activeChipInfo?.targetHref === "#achievements"
        ? "achievements"
        : "projects";
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  const hubStyle = TONE_STYLES[displayDomain.id];

  return (
    <section
      id="domains"
      className="sc-dot-grid relative isolate scroll-mt-20 overflow-clip bg-[#2f5bff] pt-28 pb-20 text-white sm:pt-32 sm:pb-24"
    >
      {/* Organic blueprint glow pools */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[12%] top-[8%] -z-10 h-[60%] w-[46%] rounded-[42%_58%_55%_45%/52%_44%_56%_48%] bg-[#4a73ff]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[14%] -bottom-[6%] -z-10 h-[56%] w-[50%] rounded-[42%_58%_55%_45%/52%_44%_56%_48%] bg-[#2449cc]"
      />

      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="02"
          eyebrow="DOMAINS"
          title="What we work on"
          description="Four core engineering tracks — click any card, topic chip, or oscilloscope channel to explore its tools and signal."
          variant="blueprint"
        />

        {/* 2x2 Domain Grid + Central Chip Hub */}
        <div
          data-domain-grid=""
          onPointerLeave={() => setHoveredChannel(null)}
          className="relative grid grid-cols-1 gap-6 pl-3.5 md:grid-cols-2 md:gap-7 md:pl-0 lg:gap-x-[276px] lg:gap-y-6 xl:gap-x-[304px]"
        >
          {DOMAINS.map((domain, index) => {
            const tone = TONE_STYLES[domain.id];
            const isActive = displayDomain.channelNumber === domain.channelNumber;

            return (
              <article
                key={domain.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredChannel(domain.channelNumber);
                  }
                }}
                className={`group relative flex min-h-[224px] flex-col justify-between gap-4 rounded-[28px] border-2 p-7 text-left transition-all duration-[350ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] sm:p-8 ${
                  tone.card
                } ${
                  isActive
                    ? "border-white opacity-100 shadow-[0_20px_44px_-16px_rgba(4,12,24,0.65)] lg:-translate-y-1.5"
                    : "border-transparent lg:opacity-75 lg:hover:opacity-100"
                }`}
              >
                {/* Stretched button keeps nested chip buttons valid HTML */}
                <button
                  type="button"
                  aria-label={`Select ${domain.name} (${domain.channel})`}
                  aria-pressed={activeChannel === domain.channelNumber}
                  onClick={() => selectChannel(domain.channelNumber)}
                  onKeyDown={(e) => {
                    const delta =
                      e.key === "ArrowRight" || e.key === "ArrowDown"
                        ? 1
                        : e.key === "ArrowLeft" || e.key === "ArrowUp"
                          ? -1
                          : 0;
                    if (!delta) return;
                    e.preventDefault();
                    const nextIndex =
                      (index + delta + DOMAINS.length) % DOMAINS.length;
                    selectChannel(DOMAINS[nextIndex].channelNumber);
                    const grid = e.currentTarget.closest("[data-domain-grid]");
                    const triggers =
                      grid?.querySelectorAll<HTMLButtonElement>(
                        "[data-card-trigger]"
                      );
                    triggers?.[nextIndex]?.focus();
                  }}
                  data-card-trigger=""
                  className="absolute inset-0 z-0 cursor-pointer rounded-[26px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#ffc93c]"
                />

                {/* Floating circular domain index badge */}
                <span className="font-mono-tech pointer-events-none absolute -left-3.5 -top-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/50 bg-[#0b1020] text-[13px] font-medium text-white shadow-md">
                  {domain.index}
                </span>

                <div className="pointer-events-none relative z-10 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-bold uppercase leading-[1.15] tracking-[0.04em] sm:text-2xl">
                      {domain.name}
                    </h3>
                    <DomainGlyph
                      id={domain.id}
                      className="h-7 w-7 shrink-0 opacity-75 lg:hidden"
                    />
                  </div>
                  <p className="max-w-[440px] text-[15px] leading-relaxed opacity-90 sm:text-base">
                    {domain.description}
                  </p>
                </div>

                {/* Interactive Topic Chips */}
                <ul className="relative z-20 m-0 flex list-none flex-wrap gap-2 p-0">
                  {domain.chips.map((chip) => {
                    const isChipSelected =
                      selectedChip?.channel === domain.channelNumber &&
                      selectedChip.chip.label === chip.label;

                    return (
                      <li key={chip.label}>
                        <button
                          type="button"
                          aria-pressed={isChipSelected}
                          onClick={() =>
                            handleChipClick(domain.channelNumber, chip)
                          }
                          className={`font-mono-tech cursor-pointer rounded-[10px] px-3 py-1.5 text-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                            isChipSelected ? tone.chipActive : tone.chip
                          }`}
                        >
                          {chip.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}

          {/* Central Rotating IC Hub (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[236px] w-[236px] -translate-x-1/2 -translate-y-1/2 lg:block xl:h-[250px] xl:w-[250px]"
          >
            <span className="absolute left-1/2 -top-[22px] h-[22px] w-0.5 -translate-x-1/2 bg-white/80" />
            <span className="absolute left-1/2 -bottom-[22px] h-[22px] w-0.5 -translate-x-1/2 bg-white/80" />
            <span className="absolute -left-[22px] top-1/2 h-0.5 w-[22px] -translate-y-1/2 bg-white/80" />
            <span className="absolute -right-[22px] top-1/2 h-0.5 w-[22px] -translate-y-1/2 bg-white/80" />

            <span className="absolute inset-0 rounded-full border-2 border-white/70" />
            <span className="absolute inset-6 rounded-full border-2 border-dotted border-white/60" />

            <div
              style={{
                transform: `rotate(${hubStyle.orbitAngle}deg)`,
              }}
              className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.3,0.8,0.25,1)]"
            >
              <span className="absolute -top-[9px] left-1/2 h-[18px] w-[18px] -translate-x-1/2 rounded-full bg-[#ffc93c] shadow-[0_0_16px_rgba(255,201,60,0.85)]" />
            </div>

            <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2">
              {DOMAINS.map((domain) => {
                const show =
                  displayDomain.channelNumber === domain.channelNumber;
                return (
                  <DomainGlyph
                    key={domain.id}
                    id={domain.id}
                    className={`col-start-1 row-start-1 h-full w-full text-[#ffc93c] transition-all duration-500 ease-[cubic-bezier(0.3,0.8,0.25,1)] ${
                      show
                        ? "scale-100 rotate-0 opacity-100"
                        : "scale-[0.85] -rotate-[10deg] opacity-0"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Signal Scope Telemetry Strip */}
        <div className="sc-scope-grid mt-8 overflow-hidden rounded-[24px] border border-white/15 shadow-[0_18px_40px_-14px_rgba(4,12,24,0.7)] ring-4 ring-[#12214f]/80 sm:mt-10">
          {/* Top Scope Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#070d1c]/90 px-5 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full ${
                  isRunning
                    ? "animate-pulse bg-[#ffc93c] shadow-[0_0_8px_#ffc93c]"
                    : "bg-slate-500"
                }`}
              />
              <span className="font-mono-tech text-xs tracking-[0.14em] text-[#ffc93c] uppercase">
                {displayDomain.channel} · {displayDomain.signalLabel}
              </span>
              <span className="hidden text-xs text-[#b8c2dc] sm:inline">
                — {displayDomain.name}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={!isRunning}
                onClick={() => setIsRunning((prev) => !prev)}
                className={`font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                  isRunning
                    ? "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white"
                    : "border-slate-500/60 bg-slate-800/80 text-slate-300 hover:text-white"
                }`}
              >
                {isRunning ? (
                  <Pause className="h-3 w-3 text-[#ffc93c]" />
                ) : (
                  <Play className="h-3 w-3 text-slate-300" />
                )}
                {isRunning ? "RUN" : "PAUSED"}
              </button>

              <button
                type="button"
                disabled={isCopying}
                onClick={handleCopyDeepLink}
                className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
              >
                {isCopying ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : copiedRecently ? (
                  <Check className="h-3 w-3 text-[#ffc93c]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copiedRecently ? "Copied!" : "Copy link"}
              </button>

              <div
                role="tablist"
                aria-label="Inspect domain signal waveform"
                className="flex flex-wrap gap-1.5"
              >
                {DOMAINS.map((domain, index) => {
                  const isScopeActive =
                    displayDomain.channelNumber === domain.channelNumber;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      role="tab"
                      aria-selected={isScopeActive}
                      tabIndex={isScopeActive ? 0 : -1}
                      onClick={() => selectChannel(domain.channelNumber)}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setHoveredChannel(domain.channelNumber);
                        }
                      }}
                      onPointerLeave={() => setHoveredChannel(null)}
                      onKeyDown={(e) => {
                        const delta =
                          e.key === "ArrowRight" || e.key === "ArrowDown"
                            ? 1
                            : e.key === "ArrowLeft" || e.key === "ArrowUp"
                              ? -1
                              : 0;
                        if (!delta) return;
                        e.preventDefault();
                        const nextIndex =
                          (index + delta + DOMAINS.length) % DOMAINS.length;
                        selectChannel(DOMAINS[nextIndex].channelNumber);
                        const tablist = e.currentTarget.parentElement;
                        const nextTab =
                          tablist?.querySelectorAll<HTMLButtonElement>(
                            '[role="tab"]'
                          )[nextIndex];
                        nextTab?.focus();
                      }}
                      className={`font-mono-tech cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] ${
                        isScopeActive
                          ? "bg-[#ffc93c] text-[#0b1020]"
                          : "bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white"
                      }`}
                    >
                      {domain.channel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live SVG Waveform */}
          <div className="relative h-24 w-full sm:h-28">
            <DomainWaveform
              activeId={displayDomain.id}
              paused={!isRunning}
              className="block h-full w-full"
            />
          </div>

          {/* Topic Detail / Workflow Action Footer */}
          <div className="flex flex-col gap-3 border-t border-white/10 bg-[#070d1c]/90 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            {activeChipInfo ? (
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <span className="font-mono-tech rounded-md bg-[#ffc93c]/15 px-2 py-0.5 text-[11px] tracking-wider text-[#ffc93c] uppercase">
                  {activeChipInfo.kind}
                </span>
                <span className="font-semibold text-white">
                  {activeChipInfo.label}:
                </span>
                <span className="text-[#b8c2dc]">{activeChipInfo.summary}</span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <span className="font-mono-tech rounded-md bg-[#7BC4FA]/15 px-2 py-0.5 text-[11px] tracking-wider text-[#7BC4FA] uppercase">
                  {displayDomain.index} · {displayDomain.name}
                </span>
                <span className="text-[#b8c2dc]">
                  {displayDomain.brief.workflow}
                </span>
              </div>
            )}

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {activeChipInfo && (
                <button
                  type="button"
                  onClick={handleClearChip}
                  className="font-mono-tech cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
                >
                  Clear
                </button>
              )}

              <button
                type="button"
                onClick={() => setBriefChannel(activeDomain.channelNumber)}
                className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-slate-200 transition-colors hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
              >
                <FileText className="h-3.5 w-3.5" />
                Track Brief
              </button>

              <button
                type="button"
                onClick={() => handleExploreProjects(activeDomain)}
                className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ffc93c] px-4 py-1.5 text-xs font-semibold text-[#0b1020] transition-colors hover:bg-[#ffd666] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
              >
                {activeChipInfo?.targetHref === "#achievements"
                  ? "View Achievements"
                  : "Explore Projects"}
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Track Brief Modal (Syllabus, Tools, Prerequisites) */}
      <DomainBriefModal
        domain={briefDomain}
        selectedChipLabel={
          briefDomain && selectedChip?.channel === briefDomain.channelNumber
            ? selectedChip.chip.label
            : null
        }
        onSelectChip={(chip) => {
          if (briefDomain) handleChipClick(briefDomain.channelNumber, chip);
        }}
        onExploreProjects={handleExploreProjects}
        onClose={() => setBriefChannel(null)}
      />

      {/* Non-intrusive Toast with Undo */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-xs shadow-2xl backdrop-blur-md sm:right-6 sm:bottom-6 ${
            toast.tone === "error"
              ? "border-rose-400/40 bg-[#1c0d14]/95 text-rose-100"
              : "border-white/15 bg-[#0b1020]/95 text-slate-100"
          }`}
        >
          <span className="leading-snug">{toast.message}</span>
          {toast.undoChip && (
            <button
              type="button"
              onClick={handleUndoClear}
              className="font-mono-tech inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#ffc93c] px-2.5 py-1 text-[11px] font-semibold text-[#0b1020] transition-colors hover:bg-[#ffd666]"
            >
              <Undo2 className="h-3 w-3" />
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="shrink-0 cursor-pointer rounded-md p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
