"use client";

import { useEffect, useRef } from "react";
import { useSiliconFab } from "@/components/background/SiliconFabContext";

interface SignalOscilloscopeProps {
  readyCount: number;
  isClosed: boolean;
  burstKey: number;
}

export default function SignalOscilloscope({
  readyCount,
  isClosed,
  burstKey,
}: SignalOscilloscopeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useSiliconFab();

  const stateRef = useRef({
    readyCount,
    isClosed,
    burstUntil: 0,
  });

  useEffect(() => {
    stateRef.current.readyCount = readyCount;
    stateRef.current.isClosed = isClosed;
  }, [readyCount, isClosed]);

  useEffect(() => {
    if (burstKey > 0) {
      stateRef.current.burstUntil = performance.now() + 420;
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth || 160;
    let height = 36;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId: number | null = null;
    let phase = 0;
    let lastTime = performance.now();

    const resize = () => {
      width = canvas.clientWidth || 160;
      height = 36;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const drawWave = (now: number, dt: number) => {
      const { readyCount: ready, isClosed: closed, burstUntil } = stateRef.current;
      const isBurst = !closed && !reducedMotion && now < burstUntil;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle center baseline
      const midY = height / 2;
      ctx.strokeStyle = "rgba(143, 184, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      const strokeColor = closed
        ? "#6ee7d8"
        : ready >= 3
          ? "#ffc93c"
          : "#8fb8ff";

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.65;
      ctx.lineJoin = "round";
      ctx.beginPath();

      if (closed) {
        // Locked Aqua square wave
        const amp = 10.5;
        const period = 28;
        const shift = reducedMotion ? 0 : phase * 8;
        for (let x = 0; x <= width; x += 1) {
          const cycle = ((x + shift) % period + period) % period;
          const y = cycle < period / 2 ? midY - amp : midY + amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      } else {
        // Sine wave scaling with readyCount + typing burst
        const baseAmp = 2.6 + ready * 2.8;
        const amp = isBurst ? Math.min(baseAmp + 4.5, 14) : baseAmp;
        const freq = isBurst ? 0.11 : 0.068;
        const speed = isBurst ? 11.5 : 4.2;
        if (!reducedMotion) {
          phase += dt * speed;
        }
        for (let x = 0; x <= width; x += 2) {
          const y = midY + Math.sin(x * freq + phase) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (stateRef.current.isClosed && !reducedMotion) {
        phase += dt * 3.5;
      }
      drawWave(now, dt);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) {
        drawWave(performance.now(), 0);
      }
    });
    ro.observe(canvas);

    resize();
    if (reducedMotion) {
      drawWave(performance.now(), 0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      ro.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, readyCount, isClosed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden h-[36px] w-full max-w-[172px] rounded-lg border border-[#8fb8ff]/14 bg-[#070b16]/65 min-[601px]:block"
    />
  );
}
