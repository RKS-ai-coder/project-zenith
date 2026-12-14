"use client";

import { useEffect, type RefObject } from "react";

interface TiltState {
  maxTilt: number;
  currentX: number;
  currentY: number;
  targetX: number;
  targetY: number;
}

const SNAP_EPSILON = 0.008;
const LERP_SPEED = 0.014;

/**
 * Coordinates IntersectionObserver scroll reveals and a single on-demand
 * requestAnimationFrame 3D magnetic tilt loop across all project cards.
 */
export function useProjectsMotion(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const revealElements = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal-item]"),
    );

    const revealAllImmediately = () => {
      for (const el of revealElements) {
        el.dataset.revealed = "true";
      }
    };

    let observer: IntersectionObserver | null = null;
    if (reducedQuery.matches || typeof IntersectionObserver === "undefined") {
      revealAllImmediately();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const target = entry.target as HTMLElement;
            target.dataset.revealed = "true";
            observer?.unobserve(target);
          }
        },
        { threshold: 0.15 },
      );

      for (const el of revealElements) {
        observer.observe(el);
      }
    }

    const cardElements = Array.from(
      root.querySelectorAll<HTMLElement>("[data-tilt-max]"),
    );

    const states = new Map<HTMLElement, TiltState>();
    for (const el of cardElements) {
      const parsedMax = Number(el.dataset.tiltMax);
      states.set(el, {
        maxTilt: Number.isFinite(parsedMax) ? parsedMax : 4,
        currentX: 0,
        currentY: 0,
        targetX: 0,
        targetY: 0,
      });
    }

    let rafId: number | null = null;
    let lastTime = 0;

    const isTiltDisabled = () => coarseQuery.matches || reducedQuery.matches;

    const resetAllTransforms = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const [el, state] of states) {
        state.currentX = 0;
        state.currentY = 0;
        state.targetX = 0;
        state.targetY = 0;
        el.style.transform = "";
      }
    };

    const tick = (now: number) => {
      if (isTiltDisabled()) {
        resetAllTransforms();
        return;
      }

      const dt = lastTime === 0 ? 16.67 : Math.min(now - lastTime, 50);
      lastTime = now;
      const alpha = 1 - Math.exp(-dt * LERP_SPEED);

      let active = false;

      for (const [el, state] of states) {
        const dx = state.targetX - state.currentX;
        const dy = state.targetY - state.currentY;

        if (Math.abs(dx) <= SNAP_EPSILON && Math.abs(dy) <= SNAP_EPSILON) {
          state.currentX = state.targetX;
          state.currentY = state.targetY;
        } else {
          state.currentX += dx * alpha;
          state.currentY += dy * alpha;
          active = true;
        }

        if (state.currentX === 0 && state.currentY === 0) {
          el.style.transform = "";
        } else {
          el.style.transform = `perspective(1000px) rotateX(${state.currentX.toFixed(3)}deg) rotateY(${state.currentY.toFixed(3)}deg)`;
        }
      }

      if (active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTime = 0;
      }
    };

    const ensureLoop = () => {
      if (rafId === null && !isTiltDisabled()) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const cleanups: Array<() => void> = [];

    for (const el of cardElements) {
      const onPointerMove = (event: PointerEvent) => {
        if (isTiltDisabled() || event.pointerType === "touch") return;
        const state = states.get(el);
        if (!state) return;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
        const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

        el.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);

        state.targetX = (0.5 - py) * 2 * state.maxTilt;
        state.targetY = (px - 0.5) * 2 * state.maxTilt;

        ensureLoop();
      };

      const waveTrack = el.querySelector<HTMLElement>(".sc-wave-track");
      const setWaveRate = (rate: number) => {
        if (!waveTrack || reducedQuery.matches) return;
        for (const anim of waveTrack.getAnimations()) {
          if (typeof anim.updatePlaybackRate === "function") {
            anim.updatePlaybackRate(rate);
          }
        }
      };

      const onWaveBoost = () => setWaveRate(3.2);
      const onWaveBase = () => setWaveRate(1);

      const onPointerReset = () => {
        const state = states.get(el);
        if (!state) return;
        state.targetX = 0;
        state.targetY = 0;
        ensureLoop();
        onWaveBase();
      };

      el.addEventListener("pointerenter", onWaveBoost, { passive: true });
      el.addEventListener("focusin", onWaveBoost);
      el.addEventListener("focusout", onWaveBase);
      el.addEventListener("pointermove", onPointerMove, { passive: true });
      el.addEventListener("pointerleave", onPointerReset, { passive: true });
      el.addEventListener("pointercancel", onPointerReset, { passive: true });

      cleanups.push(() => {
        onWaveBase();
        el.removeEventListener("pointerenter", onWaveBoost);
        el.removeEventListener("focusin", onWaveBoost);
        el.removeEventListener("focusout", onWaveBase);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerleave", onPointerReset);
        el.removeEventListener("pointercancel", onPointerReset);
      });
    }

    const onMediaChange = () => {
      if (isTiltDisabled()) {
        resetAllTransforms();
      }
      if (reducedQuery.matches) {
        revealAllImmediately();
        observer?.disconnect();
      }
    };

    coarseQuery.addEventListener("change", onMediaChange);
    reducedQuery.addEventListener("change", onMediaChange);

    return () => {
      observer?.disconnect();
      coarseQuery.removeEventListener("change", onMediaChange);
      reducedQuery.removeEventListener("change", onMediaChange);
      for (const cleanup of cleanups) cleanup();
      resetAllTransforms();
    };
  }, [sectionRef]);
}
