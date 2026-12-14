"use client";

import { useEffect, useRef } from "react";
import { useSiliconFab } from "./SiliconFabContext";

interface Point {
  x: number;
  y: number;
}

interface TracePath {
  points: Point[];
  cumLengths: number[];
  totalLength: number;
  isAnimatedChannel: boolean;
}

interface ViaPad {
  x: number;
  y: number;
  traceIndex: number;
  pathDist: number;
  glow: number;
  glowColor: string;
}

interface SignalPacket {
  traceIndex: number;
  dist: number;
  speed: number;
  color: string;
  direction: 1 | -1;
}

interface BusBend {
  y: number;
  dx: number;
}

interface BusSpec {
  baseX: number;
  startY: number;
  endY: number;
  laneSpacing: number;
  laneCount: number;
  bends: BusBend[];
}

const GOLD = "#ffc93c";
const COBALT = "#4a73ff";
const VIA_RADIUS = 3.5;
const VIA_STROKE = 1.25;
const MITER_FACTOR = Math.SQRT2 - 1;

function buildPolyline(points: Point[]): {
  points: Point[];
  cumLengths: number[];
  totalLength: number;
} {
  const cumLengths: number[] = [0];
  let total = 0;

  for (let i = 1; i < points.length; i += 1) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
    cumLengths.push(total);
  }

  return { points, cumLengths, totalLength: total };
}

function samplePolyline(
  trace: TracePath,
  targetDist: number,
): { x: number; y: number; angle: number } {
  const { points, cumLengths, totalLength } = trace;
  if (points.length === 0) return { x: 0, y: 0, angle: 0 };
  if (points.length === 1 || totalLength === 0) {
    return { x: points[0].x, y: points[0].y, angle: 0 };
  }

  const clamped = Math.max(0, Math.min(totalLength, targetDist));

  for (let i = 1; i < cumLengths.length; i += 1) {
    const segStart = cumLengths[i - 1];
    const segEnd = cumLengths[i];
    if (clamped <= segEnd || i === cumLengths.length - 1) {
      const segLen = Math.max(segEnd - segStart, 0.0001);
      const t = (clamped - segStart) / segLen;
      const p0 = points[i - 1];
      const p1 = points[i];
      return {
        x: p0.x + (p1.x - p0.x) * t,
        y: p0.y + (p1.y - p0.y) * t,
        angle: Math.atan2(p1.y - p0.y, p1.x - p0.x),
      };
    }
  }

  const last = points[points.length - 1];
  return { x: last.x, y: last.y, angle: 0 };
}

function generateParallelBus(spec: BusSpec): Point[][] {
  const lanes: Point[][] = [];
  const halfSpan = (spec.laneCount - 1) / 2;

  for (let laneIdx = 0; laneIdx < spec.laneCount; laneIdx += 1) {
    const k = laneIdx - halfSpan;
    let currX = spec.baseX + k * spec.laneSpacing;
    const pts: Point[] = [{ x: currX, y: spec.startY }];

    for (const bend of spec.bends) {
      if (bend.dx === 0) continue;
      const sgn = Math.sign(bend.dx);
      const absDx = Math.abs(bend.dx);
      const miterY = k * spec.laneSpacing * sgn * MITER_FACTOR;
      const turnStartY = bend.y - miterY;
      const turnEndY = bend.y + absDx - miterY;
      const nextX = currX + bend.dx;

      pts.push({ x: currX, y: turnStartY });
      pts.push({ x: nextX, y: turnEndY });
      currX = nextX;
    }

    pts.push({ x: currX, y: spec.endY });
    lanes.push(pts);
  }

  return lanes;
}

function generatePcbScene(width: number, height: number): {
  traces: TracePath[];
  vias: ViaPad[];
  packets: SignalPacket[];
} {
  const isDesktop = width >= 768;
  const isWideDesktop = width > 1100;

  const leftAnchor = isWideDesktop
    ? Math.max(width * 0.068, 62)
    : isDesktop
      ? Math.max(width * 0.055, 28)
      : Math.max(width * 0.032, 12);

  const rightAnchor = isWideDesktop
    ? Math.min(width * 0.932, width - 48)
    : isDesktop
      ? Math.min(width * 0.945, width - 28)
      : Math.min(width * 0.968, width - 12);

  const laneSpacing = isDesktop ? 9 : 6;
  const jog = isDesktop ? Math.min(width * 0.036, 44) : Math.min(width * 0.032, 18);

  const leftBends: BusBend[] = [
    { y: height * 0.16, dx: jog },
    { y: height * 0.41, dx: -jog * 0.65 },
    { y: height * 0.68, dx: jog * 0.55 },
  ];

  const rightBends: BusBend[] = [
    { y: height * 0.21, dx: -jog },
    { y: height * 0.49, dx: jog * 0.7 },
    { y: height * 0.76, dx: -jog * 0.6 },
  ];

  const leftLanes = generateParallelBus({
    baseX: leftAnchor,
    startY: Math.max(24, height * 0.04),
    endY: Math.min(height - 24, height * 0.96),
    laneSpacing,
    laneCount: 3,
    bends: leftBends,
  });

  const rightLanes = generateParallelBus({
    baseX: rightAnchor,
    startY: Math.max(24, height * 0.05),
    endY: Math.min(height - 24, height * 0.95),
    laneSpacing,
    laneCount: 3,
    bends: rightBends,
  });

  const traces: TracePath[] = [];
  const vias: ViaPad[] = [];

  const registerBus = (lanes: Point[][], animatedIndices: number[]) => {
    lanes.forEach((pts, idx) => {
      const built = buildPolyline(pts);
      const traceIndex = traces.length;
      traces.push({
        ...built,
        isAnimatedChannel: animatedIndices.includes(idx),
      });

      // Terminal start & end vias
      const startPt = built.points[0];
      const endPt = built.points[built.points.length - 1];
      vias.push({
        x: startPt.x,
        y: startPt.y,
        traceIndex,
        pathDist: 0,
        glow: 0,
        glowColor: GOLD,
      });
      vias.push({
        x: endPt.x,
        y: endPt.y,
        traceIndex,
        pathDist: built.totalLength,
        glow: 0,
        glowColor: GOLD,
      });

      // Intermediate via pads along vertical runs (placed cleanly off chamfer corners)
      if (built.points.length >= 6) {
        const midViaDist = built.cumLengths[2] + (built.cumLengths[3] - built.cumLengths[2]) * 0.52;
        const midSample = samplePolyline(traces[traceIndex], midViaDist);
        vias.push({
          x: midSample.x,
          y: midSample.y,
          traceIndex,
          pathDist: midViaDist,
          glow: 0,
          glowColor: COBALT,
        });
      }
      if (idx === 1 && built.points.length >= 8) {
        const lowerViaDist =
          built.cumLengths[4] + (built.cumLengths[5] - built.cumLengths[4]) * 0.45;
        const lowerSample = samplePolyline(traces[traceIndex], lowerViaDist);
        vias.push({
          x: lowerSample.x,
          y: lowerSample.y,
          traceIndex,
          pathDist: lowerViaDist,
          glow: 0,
          glowColor: GOLD,
        });
      }
    });
  };

  // 3-line left bus (lanes 0 & 2 carry packets) + 3-line right bus (lanes 0 & 2 carry packets)
  registerBus(leftLanes, [0, 2]);
  registerBus(rightLanes, [0, 2]);

  // Add subtle short chamfered Manhattan spur traces ending in hollow via pads on desktop
  if (isDesktop) {
    const spurDist = Math.min(width * 0.032, 38);
    const spurs: Point[][] = [
      [
        { x: leftAnchor + laneSpacing, y: height * 0.28 },
        { x: leftAnchor + laneSpacing + spurDist * 0.55, y: height * 0.28 + spurDist * 0.55 },
        { x: leftAnchor + laneSpacing + spurDist, y: height * 0.28 + spurDist * 0.55 },
      ],
      [
        { x: rightAnchor - laneSpacing, y: height * 0.62 },
        { x: rightAnchor - laneSpacing - spurDist * 0.55, y: height * 0.62 + spurDist * 0.55 },
        { x: rightAnchor - laneSpacing - spurDist, y: height * 0.62 + spurDist * 0.55 },
      ],
    ];

    for (const spurPts of spurs) {
      const built = buildPolyline(spurPts);
      const traceIndex = traces.length;
      traces.push({ ...built, isAnimatedChannel: false });
      const tip = spurPts[spurPts.length - 1];
      vias.push({
        x: tip.x,
        y: tip.y,
        traceIndex,
        pathDist: built.totalLength,
        glow: 0,
        glowColor: COBALT,
      });
    }
  }

  // 4 slow, calm signal packets (2 ENIG gold, 2 cobalt blue) at 45-65 px/s
  const packets: SignalPacket[] = [
    {
      traceIndex: 0,
      dist: (traces[0]?.totalLength ?? 100) * 0.15,
      speed: 48,
      color: GOLD,
      direction: 1,
    },
    {
      traceIndex: 2,
      dist: (traces[2]?.totalLength ?? 100) * 0.72,
      speed: 56,
      color: COBALT,
      direction: -1,
    },
    {
      traceIndex: 3,
      dist: (traces[3]?.totalLength ?? 100) * 0.64,
      speed: 52,
      color: COBALT,
      direction: -1,
    },
    {
      traceIndex: 5,
      dist: (traces[5]?.totalLength ?? 100) * 0.28,
      speed: 62,
      color: GOLD,
      direction: 1,
    },
  ];

  return { traces, vias, packets };
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function ManhattanPcbCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { effectiveClk } = useSiliconFab();
  const effectiveClkRef = useRef(effectiveClk);

  useEffect(() => {
    effectiveClkRef.current = effectiveClk;
  }, [effectiveClk]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scene = generatePcbScene(width, height);
    let rafId: number | null = null;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      scene = generatePcbScene(width, height);
    };

    const drawScene = (animatePackets: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Static Manhattan traces
      ctx.lineWidth = 1.15;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(143, 184, 255, 0.11)";

      for (const trace of scene.traces) {
        if (trace.points.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let i = 1; i < trace.points.length; i += 1) {
          ctx.lineTo(trace.points[i].x, trace.points[i].y);
        }
        ctx.stroke();
      }

      // 2. Signal packets traveling along buses (only when CLK is active)
      if (animatePackets) {
        const tailLength = 30;
        for (const pkt of scene.packets) {
          const trace = scene.traces[pkt.traceIndex];
          if (!trace || trace.totalLength <= 0) continue;

          const head = samplePolyline(trace, pkt.dist);
          const tailDist = pkt.dist - pkt.direction * tailLength;
          const tail = samplePolyline(trace, tailDist);

          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, hexToRgba(pkt.color, 0));
          grad.addColorStop(0.65, hexToRgba(pkt.color, 0.35));
          grad.addColorStop(1, hexToRgba(pkt.color, 0.92));

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          const steps = 6;
          for (let s = 0; s <= steps; s += 1) {
            const d = tailDist + ((pkt.dist - tailDist) * s) / steps;
            const pt = samplePolyline(trace, d);
            if (s === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();

          // Crisp packet head dot
          ctx.fillStyle = pkt.color;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 2.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 3. Hollow circular via pads (with smooth exponential fade-out when illuminated)
      for (const via of scene.vias) {
        ctx.beginPath();
        ctx.arc(via.x, via.y, VIA_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = "#080c17";
        ctx.fill();
        ctx.lineWidth = VIA_STROKE;
        ctx.strokeStyle = "rgba(143, 184, 255, 0.22)";
        ctx.stroke();

        if (via.glow > 0.015) {
          ctx.beginPath();
          ctx.arc(via.x, via.y, VIA_RADIUS, 0, Math.PI * 2);
          ctx.lineWidth = VIA_STROKE + 0.35;
          ctx.strokeStyle = hexToRgba(via.glowColor, via.glow * 0.85);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(via.x, via.y, VIA_RADIUS + 2.6, 0, Math.PI * 2);
          ctx.lineWidth = 1;
          ctx.strokeStyle = hexToRgba(via.glowColor, via.glow * 0.24);
          ctx.stroke();
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (effectiveClkRef.current) {
        for (const pkt of scene.packets) {
          const trace = scene.traces[pkt.traceIndex];
          if (!trace || trace.totalLength <= 0) continue;

          const prevDist = pkt.dist;
          let nextDist = prevDist + pkt.direction * pkt.speed * dt;

          // Wrap smoothly along the bus
          if (nextDist > trace.totalLength) {
            nextDist -= trace.totalLength;
          } else if (nextDist < 0) {
            nextDist += trace.totalLength;
          }
          pkt.dist = nextDist;

          // Illuminate vias on this trace as the packet passes
          for (const via of scene.vias) {
            if (via.traceIndex !== pkt.traceIndex) continue;
            const crossedForward =
              pkt.direction === 1 &&
              prevDist <= via.pathDist &&
              nextDist >= via.pathDist;
            const crossedBackward =
              pkt.direction === -1 &&
              prevDist >= via.pathDist &&
              nextDist <= via.pathDist;
            const near = Math.abs(nextDist - via.pathDist) < 5;

            if (crossedForward || crossedBackward || near) {
              via.glow = 1;
              via.glowColor = pkt.color;
            }
          }
        }

        // Smooth exponential decay on all illuminated vias
        const decay = Math.exp(-dt * 2.4);
        for (const via of scene.vias) {
          if (via.glow > 0.001) {
            via.glow *= decay;
          } else {
            via.glow = 0;
          }
        }

        drawScene(true);
        rafId = window.requestAnimationFrame(tick);
      } else {
        drawScene(false);
        rafId = null;
      }
    };

    const startOrRender = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = performance.now();
      if (effectiveClkRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        for (const via of scene.vias) via.glow = 0;
        drawScene(false);
      }
    };

    const handleResize = () => {
      resize();
      startOrRender();
    };

    resize();
    startOrRender();
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [effectiveClk]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
