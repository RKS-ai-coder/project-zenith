"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSiliconFab } from "@/components/background/SiliconFabContext";
import { SectionEyebrow } from "@/components/ui/SectionHeader";
import { ACHIEVEMENTS } from "@/data/achievements";
import { getEventStatus, orderedEvents } from "@/data/events";
import Achievements, {
  AchievementCorridor,
  SiliconVaultGate,
} from "../achievements/Achievements";
import "../achievements/achievementsVault.css";
import "./events.css";

const P1_END = 0.28;
const P2_END = 0.62;
const P3_START = P2_END;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Events() {
  const [isFlat, setIsFlat] = useState(false);
  const { setHideNavbar } = useSiliconFab();

  const trackRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const phase1BarRef = useRef<HTMLDivElement>(null);
  const phase1FillRef = useRef<HTMLDivElement>(null);
  const tickRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const eventsHudRef = useRef<HTMLDivElement>(null);
  const achievementsHudRef = useRef<HTMLDivElement>(null);

  const gateRef = useRef<HTMLDivElement>(null);
  const leftRailRef = useRef<HTMLDivElement>(null);
  const rightRailRef = useRef<HTMLDivElement>(null);
  const leftCoreRef = useRef<HTMLDivElement>(null);
  const rightCoreRef = useRef<HTMLDivElement>(null);
  const topLeftDogRef = useRef<HTMLDivElement>(null);
  const bottomLeftDogRef = useRef<HTMLDivElement>(null);
  const topRightDogRef = useRef<HTMLDivElement>(null);
  const bottomRightDogRef = useRef<HTMLDivElement>(null);
  const dogLedRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const seamPulseRef = useRef<HTMLDivElement>(null);

  const corridorRef = useRef<HTMLDivElement>(null);
  const ceilingRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);

  const scrollToProgress = useCallback((targetProgress: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(track.offsetHeight - window.innerHeight, 1);
    window.scrollTo({
      top: trackTop + clamp(targetProgress, 0, 1) * maxScroll,
      behavior: "smooth",
    });
  }, []);

  const handleSelectEventTick = useCallback(
    (tickIndex: number) => {
      // Last tick corresponds to GATE
      if (tickIndex >= orderedEvents.length) {
        scrollToProgress(P1_END + 0.01);
        return;
      }
      const frac = (tickIndex + 0.55) / (orderedEvents.length + 1);
      scrollToProgress(frac * P1_END);
    },
    [scrollToProgress],
  );

  const handleSelectAchievement = useCallback(
    (index: number) => {
      const denom = Math.max(ACHIEVEMENTS.length - 1, 1);
      const targetP = P3_START + (index / denom) * (1 - P3_START);
      scrollToProgress(targetP);
    },
    [scrollToProgress],
  );

  const setDogLedRef = useCallback(
    (index: number, el: HTMLSpanElement | null) => {
      dogLedRefs.current[index] = el;
    },
    [],
  );

  const handleSkipSection = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const nextTop = track.getBoundingClientRect().top + window.scrollY + track.offsetHeight;
    window.scrollTo({
      top: nextTop,
      behavior: isFlat ? "auto" : "smooth",
    });
  }, [isFlat]);

  // Detect reduced motion or tall viewports (>1700px) for .flat fallback
  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncFlat = () => {
      setIsFlat(reducedQuery.matches || window.innerHeight > 1700);
    };

    syncFlat();
    reducedQuery.addEventListener("change", syncFlat);
    window.addEventListener("resize", syncFlat, { passive: true });

    return () => {
      reducedQuery.removeEventListener("change", syncFlat);
      window.removeEventListener("resize", syncFlat);
    };
  }, []);

  // Unified rAF scroll-progress loop driving P1 -> P2 -> P3
  useEffect(() => {
    if (isFlat) {
      setHideNavbar(false);
      return;
    }

    const track = trackRef.current;
    const strip = stripRef.current;
    if (!track || !strip) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let stripWidth = strip.scrollWidth;
    let trackTop = track.getBoundingClientRect().top + window.scrollY;
    let trackSpan = Math.max(track.offsetHeight - vh, 1);

    let targetP = clamp((window.scrollY - trackTop) / trackSpan, 0, 1);
    let currentP = targetP;
    let rafId: number | null = null;
    let lastActiveDot = -1;
    let lastActiveTick = -1;
    let lastUnlatched = false;
    let lastNavHidden = false;

    const syncNavbarVisibility = () => {
      const inPinnedSection =
        window.scrollY >= trackTop - 16 &&
        window.scrollY <= trackTop + trackSpan + 16;
      if (inPinnedSection !== lastNavHidden) {
        lastNavHidden = inPinnedSection;
        setHideNavbar(inPinnedSection);
      }
    };

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      stripWidth = strip.scrollWidth;
      trackTop = track.getBoundingClientRect().top + window.scrollY;
      trackSpan = Math.max(track.offsetHeight - vh, 1);
      targetP = clamp((window.scrollY - trackTop) / trackSpan, 0, 1);
    };

    const applyFrame = (p: number) => {
      const t1 = clamp(p / P1_END, 0, 1);
      const t2 = clamp((p - P1_END) / (P2_END - P1_END), 0, 1);
      const t3 = clamp((p - P3_START) / (1 - P3_START), 0, 1);

      // Phase 1: Horizontal strip (Events -> closed Vault Gate dead-center)
      const maxShift = Math.max(stripWidth - vw, 0);
      strip.style.transform = `translate3d(${(-t1 * maxShift).toFixed(2)}px, 0, 0)`;

      if (introRef.current) {
        const introFade = clamp(1 - t1 / 0.16, 0, 1);
        introRef.current.style.opacity = String(introFade);
        introRef.current.style.transform = `translate3d(${(-t1 * 120).toFixed(1)}px, 0, 0)`;
      }

      // Phase 1 bottom progress bar & clickable ticks
      if (phase1BarRef.current) {
        const barOpacity = p <= P1_END ? 1 : clamp(1 - t2 / 0.25, 0, 1);
        phase1BarRef.current.style.opacity = String(barOpacity);
        phase1BarRef.current.style.pointerEvents = barOpacity > 0.1 ? "auto" : "none";
      }
      if (phase1FillRef.current) {
        phase1FillRef.current.style.width = `${(t1 * 100).toFixed(2)}%`;
      }

      const activeTick =
        t1 >= 0.86
          ? orderedEvents.length
          : Math.min(
              orderedEvents.length - 1,
              Math.floor(t1 * orderedEvents.length * 1.08),
            );
      if (activeTick !== lastActiveTick) {
        lastActiveTick = activeTick;
        tickRefs.current.forEach((btn, idx) => {
          if (!btn) return;
          if (idx === activeTick) {
            btn.dataset.active = "true";
          } else {
            delete btn.dataset.active;
          }
        });
      }

      // Top-left HUD cross-fade: 04 EVENTS fades before closed monolith gate, 05 ACHIEVEMENTS fades in as gate parts
      const evOpacity =
        t1 >= 0.85 ? clamp(1 - (t1 - 0.85) / 0.14, 0, 1) : 1;
      const achOpacity = clamp((t2 - 0.52) / 0.35, 0, 1);
      if (eventsHudRef.current) {
        eventsHudRef.current.style.opacity = String(evOpacity);
        eventsHudRef.current.style.pointerEvents = evOpacity > 0.3 ? "auto" : "none";
      }
      if (achievementsHudRef.current) {
        achievementsHudRef.current.style.opacity = String(achOpacity);
        achievementsHudRef.current.style.pointerEvents = achOpacity > 0.3 ? "auto" : "none";
      }

      // Phase 2: Split-Offset ENIG Gold & Obsidian Monolith Gate (2-stage choreography)
      // Stage 1 (0% -> 34%): Bevel seam continuity pulse + perimeter dog unlatch
      const s1 = clamp(t2 / 0.34, 0, 1);
      const pulseAlpha =
        t2 <= 0.005 || t2 >= 0.35 ? 0 : Math.sin(s1 * Math.PI);
      const pulseY = -100 + s1 * (vh + 130);
      const dogRetract = easeOutCubic(s1) * 34;
      const isUnlatched = t2 >= 0.16;

      if (seamPulseRef.current) {
        seamPulseRef.current.style.opacity = pulseAlpha.toFixed(3);
        seamPulseRef.current.style.transform = `translate3d(-50%, ${pulseY.toFixed(1)}px, 0)`;
      }
      if (topLeftDogRef.current) {
        topLeftDogRef.current.style.transform = `translate3d(${(-dogRetract).toFixed(1)}px, 0, 0)`;
      }
      if (bottomLeftDogRef.current) {
        bottomLeftDogRef.current.style.transform = `translate3d(${(-dogRetract).toFixed(1)}px, 0, 0)`;
      }
      if (topRightDogRef.current) {
        topRightDogRef.current.style.transform = `translate3d(${dogRetract.toFixed(1)}px, 0, 0)`;
      }
      if (bottomRightDogRef.current) {
        bottomRightDogRef.current.style.transform = `translate3d(${dogRetract.toFixed(1)}px, 0, 0)`;
      }

      if (isUnlatched !== lastUnlatched) {
        lastUnlatched = isUnlatched;
        dogLedRefs.current.forEach((led) => {
          if (!led) return;
          if (isUnlatched) {
            led.style.backgroundColor = "#4a73ff";
            led.style.boxShadow = "0 0 8px rgba(74, 115, 255, 0.9)";
          } else {
            led.style.backgroundColor = "#ffc93c";
            led.style.boxShadow = "none";
          }
        });
      }

      // Stage 2 (34% -> 100%): Staggered multi-plane parting
      const s2 = clamp((t2 - 0.34) / 0.66, 0, 1);
      const coreT = easeInOutCubic(clamp(s2 / 0.92, 0, 1));
      const railT = easeInOutCubic(clamp((s2 - 0.06) / 0.94, 0, 1));

      if (leftCoreRef.current) {
        leftCoreRef.current.style.transform = `translate3d(${(-coreT * 112).toFixed(2)}%, 0, 0)`;
      }
      if (rightCoreRef.current) {
        rightCoreRef.current.style.transform = `translate3d(${(coreT * 112).toFixed(2)}%, 0, 0)`;
      }
      if (leftRailRef.current) {
        leftRailRef.current.style.transform = `translate3d(${(-railT * 102).toFixed(2)}%, 0, 0)`;
      }
      if (rightRailRef.current) {
        rightRailRef.current.style.transform = `translate3d(${(railT * 102).toFixed(2)}%, 0, 0)`;
      }
      if (gateRef.current) {
        const gateDone = t2 >= 0.985;
        gateRef.current.style.visibility = gateDone ? "hidden" : "visible";
        gateRef.current.style.pointerEvents = gateDone ? "none" : "auto";
      }

      // Phase 3: 3D Perspective Achievements Corridor
      const corridorVisible = p >= P1_END ? clamp((t2 - 0.34) / 0.25, 0, 1) : 0;
      if (corridorRef.current) {
        corridorRef.current.style.opacity = String(corridorVisible.toFixed(3));
        corridorRef.current.style.pointerEvents = t2 >= 0.85 ? "auto" : "none";
      }

      const count = ACHIEVEMENTS.length;
      const cam = t3 * (count - 1);

      if (floorRef.current) {
        floorRef.current.style.backgroundPosition = `0px ${(cam * 180).toFixed(1)}px`;
      }
      if (ceilingRef.current) {
        ceilingRef.current.style.backgroundPosition = `0px ${(-cam * 180).toFixed(1)}px`;
      }

      const isDesktop = vw >= 768;
      const maxLaneX = isDesktop ? Math.min(vw * 0.145, 185) : 0;

      for (let i = 0; i < count; i += 1) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const rel = i - cam;
        const side = i % 2 === 0 ? -1 : 1;

        let opacity = 1;
        if (rel > 2.6 || rel < -0.75) {
          opacity = 0;
        } else if (rel > 1.75) {
          opacity = clamp((2.6 - rel) / 0.85, 0, 1);
        } else if (rel < -0.15) {
          opacity = clamp(1 - (-0.15 - rel) / 0.6, 0, 1);
        }

        const z = rel >= 0 ? -rel * 580 : -rel * 320;
        const xSpread =
          rel >= 0
            ? clamp(1 - rel * 0.24, 0.16, 1)
            : 1 + Math.abs(rel) * 0.52;
        const x = side * maxLaneX * xSpread;
        const yOffset = (i % 2 === 0 ? -4 : 6) - rel * 14;
        const rotY = isDesktop
          ? side * (rel >= 0 ? -7 - Math.min(rel, 1.5) * 4 : -12)
          : 0;

        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(100 - rel * 10));
        card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${yOffset.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg)`;
      }

      if (controlsRef.current) {
        const controlsOpacity = t2 >= 0.72 ? clamp((t2 - 0.72) / 0.25, 0, 1) : 0;
        controlsRef.current.style.opacity = String(controlsOpacity.toFixed(3));
        controlsRef.current.style.pointerEvents =
          controlsOpacity > 0.4 ? "auto" : "none";
      }

      const activeIdx = clamp(Math.round(cam), 0, count - 1);
      if (activeIdx !== lastActiveDot) {
        lastActiveDot = activeIdx;
        dotRefs.current.forEach((dot, idx) => {
          if (!dot) return;
          if (idx === activeIdx) {
            dot.style.width = "28px";
            dot.style.backgroundColor = "#ffc93c";
          } else {
            dot.style.width = "8px";
            dot.style.backgroundColor = "rgba(143, 184, 255, 0.35)";
          }
        });
        if (counterRef.current) {
          counterRef.current.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
        }
      }
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.00025) {
        currentP = targetP;
        applyFrame(currentP);
        rafId = null;
        return;
      }
      const lerp =
        currentP >= P1_END && currentP <= P2_END ? 0.13 : 0.22;
      currentP += diff * lerp;
      applyFrame(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      trackTop = track.getBoundingClientRect().top + window.scrollY;
      targetP = clamp((window.scrollY - trackTop) / trackSpan, 0, 1);
      syncNavbarVisibility();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      measure();
      syncNavbarVisibility();
      currentP = targetP;
      applyFrame(currentP);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(strip);

    measure();
    syncNavbarVisibility();
    applyFrame(currentP);
    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      setHideNavbar(false);
    };
  }, [isFlat, setHideNavbar]);

  const upcomingCount = orderedEvents.filter(
    (ev) => getEventStatus(ev.date) === "Upcoming",
  ).length;
  const completedCount = orderedEvents.length - upcomingCount;

  // Accessible & tall-viewport static fallback (.flat)
  if (isFlat) {
    return (
      <section
        id="events"
        className="sc-vault-track flat scroll-mt-20 py-20 text-[#f4f7fa] sm:py-24"
      >
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
          {/* 04 / EVENTS */}
          <div className="mb-12">
            <SectionEyebrow index="04" eyebrow="EVENTS" />
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-stretch gap-4 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
                />
                <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f4f7fa] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
                  Events<span className="text-[#8fb8ff]">.</span>
                </h2>
              </div>
              <p className="font-mono text-xs text-[#b8c2dc]">
                {upcomingCount} upcoming · {completedCount} completed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
            {orderedEvents.map((event, index) => {
              const status = getEventStatus(event.date);
              return (
                <article
                  key={event.title}
                  className="event-card relative flex min-h-[300px] flex-col overflow-hidden rounded-[24px] border border-white/15 p-6 shadow-2xl"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase">
                    <span>Event {String(index + 1).padStart(2, "0")}</span>
                    <span
                      className={`rounded-full px-3 py-1 ${
                        status === "Completed"
                          ? "bg-slate-200 text-slate-800"
                          : "bg-[#ffc93c] text-[#0b1020]"
                      }`}
                    >
                      ● {status}
                    </span>
                  </div>
                  <div className="my-auto py-5">
                    <h3 className="font-display text-2xl font-semibold leading-tight">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-blue-50/80">
                      {event.copy}
                    </p>
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-blue-100/80 uppercase">
                    Date · {event.date}
                  </p>
                </article>
              );
            })}
          </div>

          {/* 05 / ACHIEVEMENTS */}
          <Achievements />
        </div>
      </section>
    );
  }

  return (
    <section
      id="events"
      ref={trackRef}
      className="sc-vault-track scroll-mt-0 text-[#f4f7fa]"
    >
      {/* Anchor marker for Navbar #achievements link & scroll-spy */}
      <div
        id="achievements"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 left-0"
        style={{
          top: `calc(${P3_START} * (100% - 100vh))`,
          height: `calc(${1 - P3_START} * (100% - 100vh) + 100vh)`,
        }}
      />

      <div className="sc-vault-pin">
        {/* Top-Left Cross-Fading Section Header + Top-Right SKIP Control */}
        <div className="pointer-events-none absolute inset-x-0 top-6 z-40 sm:top-8">
          <div className="mx-auto flex w-full max-w-7xl items-start justify-between gap-4 px-6 sm:px-10 lg:px-14">
            <div className="relative h-14 min-w-0 flex-1">
              {/* Phase 1 Header */}
              <div ref={eventsHudRef} className="pointer-events-auto absolute inset-0">
                <SectionEyebrow index="04" eyebrow="EVENTS" />
                <p className="mt-2 truncate font-mono text-[11px] tracking-[0.08em] text-[#b8c2dc]">
                  {upcomingCount} upcoming · {completedCount} completed
                </p>
              </div>

              {/* Phase 2/3 Header */}
              <div
                ref={achievementsHudRef}
                style={{ opacity: 0, pointerEvents: "none" }}
                className="absolute inset-0"
              >
                <SectionEyebrow index="05" eyebrow="ACHIEVEMENTS" />
                <p className="mt-2 truncate font-mono text-[11px] tracking-[0.08em] text-[#b8c2dc]">
                  Club Milestones &amp; Honours
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkipSection}
              className="sc-vault-btn pointer-events-auto mt-0.5 shrink-0 cursor-pointer rounded-full border border-[#8fb8ff]/25 bg-[#0b1020]/75 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#8fb8ff] uppercase backdrop-blur-md transition-colors hover:border-[#ffc93c]/50 hover:text-[#ffc93c]"
            >
              SKIP ↓
            </button>
          </div>
        </div>

        {/* Phase 3 Layer (behind Vault Doors, reveals as doors part) */}
        <AchievementCorridor
          corridorRef={corridorRef}
          ceilingRef={ceilingRef}
          floorRef={floorRef}
          cardRefs={cardRefs}
          dotRefs={dotRefs}
          counterRef={counterRef}
          controlsRef={controlsRef}
          onSelectAchievement={handleSelectAchievement}
        />

        {/* Phase 1 + Phase 2 Horizontal Strip (Events -> Flush Silicon Vault Gate) */}
        <div
          ref={stripRef}
          className="sc-vault-strip pointer-events-none relative z-20"
        >
          {/* Intro + Existing Events Cards */}
          <div className="pointer-events-auto flex h-full items-center gap-6 pt-12 pb-6 pl-6 pr-[8vw] sm:gap-8 sm:pt-14 sm:pl-10 lg:pl-[max(3.5rem,calc((100vw-80rem)/2+3.5rem))]">
            <div
              ref={introRef}
              className="w-[78vw] max-w-[360px] shrink-0 sm:w-[340px] lg:w-[365px]"
            >
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.22em] text-[#ffc93c] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#ffc93c]"
                />
                <span>Signal detected</span>
              </div>

              <div className="mt-4 flex items-stretch gap-4">
                <span
                  aria-hidden="true"
                  className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
                />
                <h2 className="font-display text-5xl font-bold tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem] lg:leading-[0.98]">
                  Events<span className="text-[#8fb8ff]">.</span>
                </h2>
              </div>

              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#b8c2dc]">
                Follow the trace through workshops, competitions and nights spent
                turning ideas into working hardware.
              </p>

              <button
                type="button"
                onClick={() => handleSelectEventTick(0)}
                className="sc-vault-btn mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#8fb8ff]/25 bg-[#0e1936]/80 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#8fb8ff] uppercase transition-colors hover:border-[#ffc93c]/55 hover:text-[#ffc93c]"
              >
                <span>Scroll to explore</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            {orderedEvents.map((event, index) => {
              const status = getEventStatus(event.date);
              return (
                <article
                  key={event.title}
                  className="event-card relative flex h-[52vh] min-h-[360px] w-[82vw] max-w-[520px] shrink-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/15 p-5 shadow-2xl sm:h-[55vh] sm:min-h-[430px] sm:w-[54vw] sm:rounded-[2.25rem] sm:p-9 lg:w-[42vw]"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] uppercase">
                    <span>Event {String(index + 1).padStart(2, "0")}</span>
                    <span
                      className={`rounded-full px-3 py-1 ${
                        status === "Completed"
                          ? "bg-slate-200 text-slate-700"
                          : "bg-[#F5D565] text-[#091327]"
                      }`}
                    >
                      ● {status}
                    </span>
                  </div>
                  <div className="my-auto">
                    <h3 className="max-w-md text-xl font-semibold leading-tight sm:text-4xl">
                      {event.title}
                    </h3>
                    <p className="mt-4 max-w-md text-xs leading-5 text-blue-50/75 sm:mt-5 sm:text-base sm:leading-7">
                      {event.copy}
                    </p>
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.25em] text-blue-100/80 uppercase">
                    Date · {event.date}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-12 right-4 text-[11rem] font-bold leading-none text-white/[0.07]"
                  >
                    {index + 1}
                  </span>
                </article>
              );
            })}
          </div>

          {/* Flush Split-Offset ENIG Gold & Obsidian Monolith Gate (100vw x 100vh) */}
          <SiliconVaultGate
            gateRef={gateRef}
            leftRailRef={leftRailRef}
            rightRailRef={rightRailRef}
            leftCoreRef={leftCoreRef}
            rightCoreRef={rightCoreRef}
            topLeftDogRef={topLeftDogRef}
            bottomLeftDogRef={bottomLeftDogRef}
            topRightDogRef={topRightDogRef}
            bottomRightDogRef={bottomRightDogRef}
            setDogLedRef={setDogLedRef}
            seamPulseRef={seamPulseRef}
          />
        </div>

        {/* Phase 1 Bottom Progress Bar with Clickable Ticks (01..04 + GATE) */}
        <div
          ref={phase1BarRef}
          className="pointer-events-auto absolute inset-x-0 bottom-6 z-30 sm:bottom-8"
        >
          <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-6 font-mono text-[10px] tracking-[0.2em] text-[#b8c2dc] sm:px-10 lg:px-14">
            <div className="flex items-center gap-2 sm:gap-3">
              {orderedEvents.map((ev, idx) => (
                <button
                  key={ev.title}
                  ref={(el) => {
                    tickRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectEventTick(idx)}
                  aria-label={`Jump to Event ${String(idx + 1).padStart(2, "0")}: ${ev.title}`}
                  className="sc-vault-btn cursor-pointer rounded px-1.5 py-0.5 text-[#b8c2dc]/70 transition-colors hover:text-white data-[active=true]:bg-[#ffc93c]/15 data-[active=true]:text-[#ffc93c]"
                >
                  {String(idx + 1).padStart(2, "0")}
                </button>
              ))}
            </div>

            <div className="relative h-px flex-1 bg-white/15">
              <div
                ref={phase1FillRef}
                style={{ width: "0%" }}
                className="absolute inset-y-0 left-0 bg-[#ffc93c]"
              />
            </div>

            <button
              ref={(el) => {
                tickRefs.current[orderedEvents.length] = el;
              }}
              type="button"
              onClick={() => handleSelectEventTick(orderedEvents.length)}
              aria-label="Jump to Silicon Vault Gate"
              className="sc-vault-btn cursor-pointer rounded px-2 py-0.5 text-[#b8c2dc]/80 transition-colors hover:text-[#ffc93c] data-[active=true]:bg-[#ffc93c]/15 data-[active=true]:text-[#ffc93c]"
            >
              GATE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
