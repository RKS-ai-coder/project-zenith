"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import pineGorgeBg from "@/assets/images/pine-gorge-bg.jpg";
import { useSiliconFab } from "@/components/background/SiliconFabContext";
import "./pineGorgeSquall.css";

interface Point {
  x: number;
  y: number;
}

interface BoltSegment {
  points: Point[];
  tier: "main" | "fork" | "twig" | "cloud";
}

interface CloudPocket {
  x: number;
  y: number;
  r: number;
  alphaRatio: number;
}

interface LightningBolt {
  side: "left" | "right";
  originX: number;
  originY: number;
  endX: number;
  endY: number;
  age: number;
  life: number;
  peakBloom: number;
  pairedX: number | null;
  pockets: CloudPocket[];
  segments: BoltSegment[];
}

interface MistPuff {
  xRatio: number;
  yRatio: number;
  scaleX: number;
  scaleY: number;
  speed: number;
  alpha: number;
  spriteIdx: number;
}

interface RainStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  width: number;
}

/** Authentic lightning crackle envelope (fast snap, crisp restrike, plasma fade) */
function evalBoltIntensity(age: number, life: number): number {
  const p = age / Math.max(life, 0.001);
  if (p <= 0 || p >= 1) return 0;
  if (p < 0.05) return p / 0.05;
  if (p < 0.14) return 1 - ((p - 0.05) / 0.09) * 0.88;
  if (p < 0.22) return 0.12 + ((p - 0.14) / 0.08) * 0.84;
  if (p < 0.3) return 0.96 - ((p - 0.22) / 0.08) * 0.52;
  const u = (p - 0.3) / 0.7;
  return 0.44 * Math.pow(1 - u, 1.9);
}

/** Asymmetric orthogonal fractal subdivision for genuine crisp lightning kinks */
function buildFractalArc(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  disp: number,
  depth: number,
): Point[] {
  if (depth <= 0) {
    return [
      { x: x1, y: y1 },
      { x: x2, y: y2 },
    ];
  }

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  // Off-center split breaks uniform triangle zig-zags
  const split = 0.38 + Math.random() * 0.24;
  const offset = (Math.random() - 0.5) * 2 * disp;
  const mx = x1 + dx * split + nx * offset;
  const my = y1 + dy * split + ny * offset;

  const left = buildFractalArc(x1, y1, mx, my, disp * 0.53, depth - 1);
  const right = buildFractalArc(mx, my, x2, y2, disp * 0.53, depth - 1);
  return [...left.slice(0, -1), ...right];
}

function createForkedBolt(
  width: number,
  height: number,
  normX: number,
): LightningBolt {
  const clampedX = Math.min(0.92, Math.max(0.08, normX));
  const side: "left" | "right" = clampedX < 0.52 ? "left" : "right";

  const originX = clampedX * width;
  const originY = height * (0.04 + Math.random() * 0.06);
  const endX = originX + (Math.random() - 0.5) * Math.min(width * 0.14, 115);
  const endY = height * (0.44 + Math.random() * 0.15);

  const trunkDisp = Math.max(28, Math.min(width * 0.045, 58));
  const mainPoints = buildFractalArc(
    originX,
    originY,
    endX,
    endY,
    trunkDisp,
    6,
  );

  const segments: BoltSegment[] = [{ points: mainPoints, tier: "main" }];

  // 2–4 delicate primary forks + hair-thin ionized twigs
  const forkCount = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < forkCount; i += 1) {
    const t = 0.16 + (i / forkCount) * 0.55 + Math.random() * 0.12;
    const idx = Math.min(
      mainPoints.length - 3,
      Math.max(2, Math.floor(t * mainPoints.length)),
    );
    const anchor = mainPoints[idx];
    const dir = Math.random() < 0.5 ? -1 : 1;
    const reachX = dir * (28 + Math.random() * Math.min(width * 0.1, 90));
    const reachY = height * (0.12 + Math.random() * 0.16);
    const forkPoints = buildFractalArc(
      anchor.x,
      anchor.y,
      anchor.x + reachX,
      Math.min(height * 0.64, anchor.y + reachY),
      trunkDisp * 0.42,
      5,
    );
    segments.push({ points: forkPoints, tier: "fork" });

    if (forkPoints.length > 6 && Math.random() < 0.72) {
      const fIdx = Math.floor(forkPoints.length * (0.35 + Math.random() * 0.35));
      const fAnchor = forkPoints[fIdx];
      const twigPoints = buildFractalArc(
        fAnchor.x,
        fAnchor.y,
        fAnchor.x + dir * (16 + Math.random() * 34),
        Math.min(height * 0.68, fAnchor.y + height * (0.06 + Math.random() * 0.08)),
        trunkDisp * 0.22,
        4,
      );
      segments.push({ points: twigPoints, tier: "twig" });
    }
  }

  // Subtle horizontal spider-lightning crawling inside the upper cloud deck
  if (Math.random() < 0.75) {
    const dir = Math.random() < 0.5 ? -1 : 1;
    const cloudEndX = originX + dir * (width * (0.08 + Math.random() * 0.1));
    const cloudEndY = originY + height * (0.03 + Math.random() * 0.06);
    segments.push({
      points: buildFractalArc(
        originX,
        originY + 8,
        cloudEndX,
        cloudEndY,
        trunkDisp * 0.36,
        4,
      ),
      tier: "cloud",
    });
  }

  // Restrained horizontal cloud-bank sheet illumination
  const baseR = Math.max(width * 0.14, height * 0.34);
  const pockets: CloudPocket[] = [
    { x: originX, y: height * 0.12, r: baseR * 1.1, alphaRatio: 1.0 },
    {
      x: originX + (Math.random() - 0.5) * baseR * 1.3,
      y: height * (0.08 + Math.random() * 0.07),
      r: baseR * 0.75,
      alphaRatio: 0.62,
    },
  ];

  // ~30% subtle opposite-bank flash
  const pairedX =
    Math.random() < 0.3
      ? side === "left"
        ? width * (0.68 + Math.random() * 0.2)
        : width * (0.12 + Math.random() * 0.2)
      : null;

  return {
    side,
    originX,
    originY,
    endX,
    endY,
    age: 0,
    life: 0.52 + Math.random() * 0.18,
    peakBloom: 0.25 + Math.random() * 0.08,
    pairedX,
    pockets,
    segments,
  };
}

function createMistSprite(seed: number): HTMLCanvasElement {
  const size = 256;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const ctx = off.getContext("2d");
  if (!ctx) return off;

  const lobes = 4;
  for (let i = 0; i < lobes; i += 1) {
    const angle = (i / lobes) * Math.PI * 2 + seed * 1.1;
    const cx = size * 0.5 + Math.cos(angle) * (size * 0.12);
    const cy = size * 0.5 + Math.sin(angle) * (size * 0.08);
    const radius = size * (0.28 + ((i + seed) % 3) * 0.06);
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, "rgba(218, 228, 250, 0.38)");
    grad.addColorStop(0.55, "rgba(182, 202, 238, 0.14)");
    grad.addColorStop(1, "rgba(182, 202, 238, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  return off;
}

export default function PineGorgeSquall() {
  const { reducedMotion } = useSiliconFab();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [imgFailed, setImgFailed] = useState(false);

  const triggerBoltAtRef = useRef<((normX: number) => void) | null>(null);
  const parallaxTargetRef = useRef({ x: 0, y: 0 });
  const hoveredRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let width = section.clientWidth || 1200;
    let height = section.clientHeight || 420;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    let mistSprites: HTMLCanvasElement[] = [];
    try {
      mistSprites = [createMistSprite(1), createMistSprite(2), createMistSprite(3)];
    } catch {
      mistSprites = [];
    }

    // 6 pre-baked soft mist puffs drifting slowly along mid-valley (y ~ 0.54 - 0.82)
    const mists: MistPuff[] = [
      { xRatio: 0.1, yRatio: 0.64, scaleX: 1.4, scaleY: 0.38, speed: 0.008, alpha: 0.2, spriteIdx: 0 },
      { xRatio: 0.28, yRatio: 0.72, scaleX: 1.25, scaleY: 0.34, speed: 0.0105, alpha: 0.18, spriteIdx: 1 },
      { xRatio: 0.48, yRatio: 0.78, scaleX: 1.5, scaleY: 0.42, speed: 0.007, alpha: 0.22, spriteIdx: 2 },
      { xRatio: 0.66, yRatio: 0.68, scaleX: 1.35, scaleY: 0.36, speed: 0.009, alpha: 0.19, spriteIdx: 0 },
      { xRatio: 0.84, yRatio: 0.58, scaleX: 1.3, scaleY: 0.36, speed: 0.0075, alpha: 0.17, spriteIdx: 1 },
      { xRatio: 0.42, yRatio: 0.55, scaleX: 1.15, scaleY: 0.32, speed: 0.0115, alpha: 0.15, spriteIdx: 2 },
    ];

    // 210 calm, finely tapered multi-depth rainfall streaks (~12 deg left-downward)
    const rainCount = 210;
    const rain: RainStreak[] = Array.from({ length: rainCount }, (_, idx) => {
      const tier = idx % 5; // 0 = soft foreground drop, 1-2 = midground sheet, 3-4 = fine background drizzle
      if (tier === 0) {
        return {
          x: Math.random() * (width + 120),
          y: Math.random() * height,
          len: 28 + Math.random() * 12,
          speed: 440 + Math.random() * 110,
          alpha: 0.26 + Math.random() * 0.1,
          width: 1.25,
        };
      }
      if (tier <= 2) {
        return {
          x: Math.random() * (width + 120),
          y: Math.random() * height,
          len: 20 + Math.random() * 10,
          speed: 360 + Math.random() * 100,
          alpha: 0.2 + Math.random() * 0.08,
          width: 0.95,
        };
      }
      return {
        x: Math.random() * (width + 120),
        y: Math.random() * height,
        len: 14 + Math.random() * 8,
        speed: 280 + Math.random() * 80,
        alpha: 0.13 + Math.random() * 0.06,
        width: 0.75,
      };
    });

    const activeBolts: LightningBolt[] = [];
    let nextStrikeIn = 3.8 + Math.random() * 3.7;
    let welcomeFired = false;
    let welcomeTimer: number | null = null;
    let inView = false;
    let rafId: number | null = null;
    let lastTs = performance.now();

    const parallaxCurrent = { x: 0, y: 0 };

    const applySize = () => {
      const prevW = width;
      width = section.clientWidth || 1200;
      height = section.clientHeight || 420;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (prevW > 0 && Math.abs(width - prevW) > 10) {
        for (const drop of rain) {
          drop.x = Math.random() * (width + 80);
          drop.y = Math.random() * height;
        }
      }
    };

    const drawStaticBackdropWeather = () => {
      if (!ctx) return;
      try {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        for (const puff of mists) {
          const sprite = mistSprites[puff.spriteIdx];
          if (!sprite) continue;
          const base = Math.max(160, Math.min(260, width * 0.24));
          const pw = base * puff.scaleX;
          const ph = base * puff.scaleY;
          ctx.save();
          ctx.globalAlpha = puff.alpha * 0.85;
          ctx.drawImage(
            sprite,
            puff.xRatio * width - pw * 0.5,
            puff.yRatio * height - ph * 0.5,
            pw,
            ph,
          );
          ctx.restore();
        }
      } catch {
        // Safe canvas guard
      }
    };

    triggerBoltAtRef.current = (normX: number) => {
      if (reducedMotion) return;
      activeBolts.push(createForkedBolt(width, height, normX));
      nextStrikeIn = 3.8 + Math.random() * 3.7;
    };

    applySize();
    const ro = new ResizeObserver(() => {
      applySize();
      if (reducedMotion) {
        drawStaticBackdropWeather();
      }
    });
    ro.observe(section);

    if (reducedMotion) {
      drawStaticBackdropWeather();
      section.style.setProperty("--flash", "0");
      section.style.setProperty("--flash-l", "0");
      section.style.setProperty("--flash-r", "0");
      section.style.setProperty("--px", "0px");
      section.style.setProperty("--py", "0px");
      section.style.setProperty("--tx", "0px");
      section.style.setProperty("--ty", "0px");

      return () => {
        ro.disconnect();
      };
    }

    const renderFrame = (now: number) => {
      if (!inView || !ctx) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      try {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        // Smooth pointer parallax lerp (alpha ~ 0.08, max +/-10px X, +/-6px Y)
        const target = parallaxTargetRef.current;
        parallaxCurrent.x += (target.x - parallaxCurrent.x) * 0.08;
        parallaxCurrent.y += (target.y - parallaxCurrent.y) * 0.08;
        section.style.setProperty("--px", `${parallaxCurrent.x.toFixed(2)}px`);
        section.style.setProperty("--py", `${parallaxCurrent.y.toFixed(2)}px`);
        section.style.setProperty(
          "--tx",
          `${(-parallaxCurrent.x * 0.4).toFixed(2)}px`,
        );
        section.style.setProperty(
          "--ty",
          `${(-parallaxCurrent.y * 0.4).toFixed(2)}px`,
        );

        // Auto-strike schedule (3.8s–7.5s)
        nextStrikeIn -= dt;
        if (nextStrikeIn <= 0) {
          const rx = 0.1 + Math.random() * 0.8;
          activeBolts.push(createForkedBolt(width, height, rx));
          nextStrikeIn = 3.8 + Math.random() * 3.7;
        }

        // Update active bolts
        let maxLeft = 0;
        let maxRight = 0;
        let dominantSide: "left" | "right" | null = null;
        let dominantIntensity = 0;

        for (let i = activeBolts.length - 1; i >= 0; i -= 1) {
          const b = activeBolts[i];
          b.age += dt;
          if (b.age >= b.life) {
            activeBolts.splice(i, 1);
            continue;
          }
          const intensity = evalBoltIntensity(b.age, b.life);
          if (b.side === "left") {
            maxLeft = Math.max(maxLeft, intensity);
          } else {
            maxRight = Math.max(maxRight, intensity);
          }
          if (intensity > dominantIntensity) {
            dominantIntensity = intensity;
            dominantSide = b.side;
          }
        }

        const totalFlash = Math.min(1, Math.max(maxLeft, maxRight));
        section.style.setProperty("--flash", totalFlash.toFixed(3));
        section.style.setProperty("--flash-l", maxLeft.toFixed(3));
        section.style.setProperty("--flash-r", maxRight.toFixed(3));

        // 1. Volumetric Cloud-Pocket Sheet Flash + Tapered Stepped-Leader Bolts
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        for (const bolt of activeBolts) {
          const intensity = evalBoltIntensity(bolt.age, bolt.life);
          if (intensity <= 0.01) continue;

          const isLeft = bolt.side === "left";
          const cloudRgb = isLeft ? "110, 175, 255" : "255, 195, 60";
          const haloRgb = isLeft ? "143, 184, 255" : "255, 201, 60";
          const coreRgb = isLeft ? "247, 251, 255" : "255, 250, 240";

          // Horizontal cloud-deck illumination pockets (wider than tall to match cloud strata)
          for (const pocket of bolt.pockets) {
            ctx.save();
            ctx.translate(pocket.x, pocket.y);
            ctx.scale(2.25, 0.72);
            const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, pocket.r);
            const peakA = bolt.peakBloom * pocket.alphaRatio * intensity;
            grad.addColorStop(0, `rgba(${cloudRgb}, ${peakA.toFixed(3)})`);
            grad.addColorStop(
              0.46,
              `rgba(${cloudRgb}, ${(peakA * 0.38).toFixed(3)})`,
            );
            grad.addColorStop(1, `rgba(${cloudRgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, pocket.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Bright cloud-exit hotspot & subtle ridge strike illumination
          const exitR = Math.max(36, height * 0.14);
          const exitGrad = ctx.createRadialGradient(
            bolt.originX,
            bolt.originY,
            0,
            bolt.originX,
            bolt.originY,
            exitR,
          );
          exitGrad.addColorStop(0, `rgba(${coreRgb}, ${(0.42 * intensity).toFixed(3)})`);
          exitGrad.addColorStop(1, `rgba(${cloudRgb}, 0)`);
          ctx.fillStyle = exitGrad;
          ctx.beginPath();
          ctx.arc(bolt.originX, bolt.originY, exitR, 0, Math.PI * 2);
          ctx.fill();

          const strikeR = Math.max(44, height * 0.16);
          const strikeGrad = ctx.createRadialGradient(
            bolt.endX,
            bolt.endY,
            0,
            bolt.endX,
            bolt.endY,
            strikeR,
          );
          strikeGrad.addColorStop(0, `rgba(${coreRgb}, ${(0.34 * intensity).toFixed(3)})`);
          strikeGrad.addColorStop(1, `rgba(${cloudRgb}, 0)`);
          ctx.fillStyle = strikeGrad;
          ctx.beginPath();
          ctx.arc(bolt.endX, bolt.endY, strikeR, 0, Math.PI * 2);
          ctx.fill();

          // Optional (~35%) subtle opposite-bank horizontal cloud glow
          if (bolt.pairedX !== null) {
            const oppRgb = isLeft ? "255, 195, 60" : "110, 175, 255";
            const oppR = Math.max(width * 0.15, height * 0.36);
            ctx.save();
            ctx.translate(bolt.pairedX, bolt.originY + height * 0.08);
            ctx.scale(2.1, 0.72);
            const oppGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, oppR);
            const oppA = bolt.peakBloom * intensity * 0.34;
            oppGrad.addColorStop(0, `rgba(${oppRgb}, ${oppA.toFixed(3)})`);
            oppGrad.addColorStop(1, `rgba(${oppRgb}, 0)`);
            ctx.fillStyle = oppGrad;
            ctx.beginPath();
            ctx.arc(0, 0, oppR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Crisp continuous fractal passes (atmospheric scatter -> corona -> blinding core)
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          for (const seg of bolt.segments) {
            const pts = seg.points;
            if (pts.length < 2) continue;

            const wScale =
              seg.tier === "main"
                ? 1.0
                : seg.tier === "fork"
                  ? 0.55
                  : seg.tier === "cloud"
                    ? 0.42
                    : 0.28;
            const aScale =
              seg.tier === "main"
                ? 1.0
                : seg.tier === "fork"
                  ? 0.72
                  : seg.tier === "cloud"
                    ? 0.5
                    : 0.48;

            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let j = 1; j < pts.length; j += 1) {
              ctx.lineTo(pts[j].x, pts[j].y);
            }

            // Pass 1: Soft outer atmospheric glow
            ctx.strokeStyle = `rgba(${haloRgb}, ${(0.18 * intensity * aScale).toFixed(3)})`;
            ctx.lineWidth = Math.max(2, 11 * wScale);
            ctx.stroke();

            // Pass 2: Saturated electric corona
            ctx.strokeStyle = `rgba(${haloRgb}, ${(0.58 * intensity * aScale).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.9, 3.8 * wScale);
            ctx.stroke();

            // Pass 3: Razor-sharp blinding white plasma core
            ctx.strokeStyle = `rgba(255, 255, 255, ${(0.98 * intensity * aScale).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.45, 1.65 * wScale);
            ctx.stroke();
          }
        }

        ctx.restore();

        // 2. Mid-Valley Mist Sprites
        for (const puff of mists) {
          puff.xRatio += puff.speed * dt;
          if (puff.xRatio > 1.25) puff.xRatio = -0.25;
          if (puff.xRatio < -0.25) puff.xRatio = 1.25;

          const sprite = mistSprites[puff.spriteIdx];
          if (!sprite) continue;
          const base = Math.max(160, Math.min(260, width * 0.24));
          const pw = base * puff.scaleX;
          const ph = base * puff.scaleY;
          const px = puff.xRatio * width - pw * 0.5;
          const py = puff.yRatio * height - ph * 0.5;

          ctx.save();
          ctx.globalAlpha = puff.alpha;
          ctx.drawImage(sprite, px, py, pw, ph);

          if (dominantSide && dominantIntensity > 0.14) {
            const matchesSide =
              (dominantSide === "left" && puff.xRatio < 0.65) ||
              (dominantSide === "right" && puff.xRatio > 0.35);
            if (matchesSide) {
              ctx.globalCompositeOperation = "lighter";
              ctx.globalAlpha = puff.alpha * dominantIntensity * 0.4;
              const tintGrad = ctx.createRadialGradient(
                puff.xRatio * width,
                puff.yRatio * height,
                0,
                puff.xRatio * width,
                puff.yRatio * height,
                pw * 0.46,
              );
              const tintRgb =
                dominantSide === "left" ? "143, 184, 255" : "255, 201, 60";
              tintGrad.addColorStop(0, `rgba(${tintRgb}, 0.48)`);
              tintGrad.addColorStop(1, `rgba(${tintRgb}, 0)`);
              ctx.fillStyle = tintGrad;
              ctx.fillRect(px, py, pw, ph);
            }
          }
          ctx.restore();
        }

        // 3. Soft Calm Atmospheric Rainfall (~12 deg slant)
        const rainBoost = hoveredRef.current ? 1.15 : 1;
        const slopeX = -0.2125;
        const slopeY = 0.978;

        ctx.lineCap = "round";
        for (const drop of rain) {
          const step = drop.speed * rainBoost * dt;
          drop.x += slopeX * step;
          drop.y += slopeY * step;

          if (drop.y > height + 36 || drop.x < -36) {
            drop.x = Math.random() * (width + 120);
            drop.y = -32 - Math.random() * 48;
          }

          let strokeRgb = "214, 228, 250";
          let strokeAlpha = drop.alpha;

          if (dominantSide && dominantIntensity > 0.12) {
            const nearBolt =
              (dominantSide === "left" && drop.x < width * 0.62) ||
              (dominantSide === "right" && drop.x >= width * 0.38);
            if (nearBolt) {
              strokeRgb =
                dominantSide === "left" ? "165, 204, 255" : "255, 218, 128";
              strokeAlpha = Math.min(
                0.54,
                drop.alpha + dominantIntensity * 0.22,
              );
            } else {
              strokeAlpha = Math.min(
                0.42,
                drop.alpha + dominantIntensity * 0.1,
              );
            }
          }

          const endX = drop.x + slopeX * drop.len;
          const endY = drop.y + slopeY * drop.len;

          // Fade both ends gently so drops read like soft motion-blurred rain rather than harsh lines
          const rainGrad = ctx.createLinearGradient(
            drop.x,
            drop.y,
            endX,
            endY,
          );
          rainGrad.addColorStop(0, `rgba(${strokeRgb}, 0)`);
          rainGrad.addColorStop(
            0.62,
            `rgba(${strokeRgb}, ${(strokeAlpha * 0.85).toFixed(3)})`,
          );
          rainGrad.addColorStop(
            1,
            `rgba(${strokeRgb}, ${(strokeAlpha * 0.16).toFixed(3)})`,
          );

          ctx.strokeStyle = rainGrad;
          ctx.lineWidth = drop.width;
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(endX, endY);
          ctx.stroke();
        }
      } catch {
        // Safe canvas guard
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          startLoop();
          if (!welcomeFired) {
            welcomeFired = true;
            welcomeTimer = window.setTimeout(() => {
              if (inView) {
                activeBolts.push(createForkedBolt(width, height, 0.34));
              }
            }, 900);
          }
        } else {
          stopLoop();
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(section);

    // Ensure immediate start if already visible inside viewport on mount/reload
    const initRect = section.getBoundingClientRect();
    if (initRect.top < window.innerHeight + 120 && initRect.bottom > -120) {
      inView = true;
      startLoop();
      if (!welcomeFired) {
        welcomeFired = true;
        welcomeTimer = window.setTimeout(() => {
          if (inView) {
            activeBolts.push(createForkedBolt(width, height, 0.34));
          }
        }, 700);
      }
    }

    return () => {
      io.disconnect();
      ro.disconnect();
      stopLoop();
      if (welcomeTimer !== null) {
        window.clearTimeout(welcomeTimer);
      }
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    // Translate opposite cursor: max +/-10px X, +/-6px Y
    parallaxTargetRef.current = {
      x: -nx * 10,
      y: -ny * 6,
    };
  };

  const handlePointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") {
      hoveredRef.current = true;
    }
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    parallaxTargetRef.current = { x: 0, y: 0 };
  };

  const handleStrikeClick = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    triggerBoltAtRef.current?.(normX);
  };

  return (
    <section
      ref={sectionRef}
      id="storm-finale"
      aria-label="Short Circuit atmospheric footer showcase"
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleStrikeClick}
      className="storm-finale"
    >
      {/* Layer 1 (z-index: 0) — Clean Background Image + Parallax */}
      {imgFailed ? (
        <div aria-hidden="true" className="storm-bg-fallback" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={pineGorgeBg.src}
          alt=""
          aria-hidden="true"
          onError={() => setImgFailed(true)}
          className="storm-bg"
        />
      )}

      {/* Layer 1B (z-index: 1) — Subtle Dual-Tone Storm Wash */}
      <div aria-hidden="true" className="storm-wash" />

      {/* Layer 2 (z-index: 2) — High-DPI Weather Canvas */}
      <canvas ref={canvasRef} aria-hidden="true" className="storm-canvas" />

      {/* Layer 3 (z-index: 3) — Gorge-Notched Wordmark */}
      <div className="storm-title-wrap">
        <div aria-hidden="true" className="storm-title-scrim" />
        <p className="storm-wordmark">
          <span className="storm-word-left">SHORT</span>
          <span className="storm-word-right">CIRCUIT</span>
        </p>
      </div>

      {/* Layer 4 (z-index: 4) — Foreground Gorge Mist Veil & Edge Vignettes */}
      <div aria-hidden="true" className="storm-foreground-fog">
        <div className="storm-fog-band-a" />
        <div className="storm-fog-band-b" />
      </div>
      <div aria-hidden="true" className="storm-vignette" />

      {/* Layer 5 (z-index: 5) — Quiet Hover Cue */}
      <span aria-hidden="true" className="storm-cue">
        CLICK FOR THUNDER
      </span>
    </section>
  );
}
