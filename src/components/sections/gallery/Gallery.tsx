"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import PhotoViewer from "./PhotoViewer";
import { colorOf, PhotoArt, PHOTOS, ROWS } from "./photos";

const pauseClass =
  "min-h-11 cursor-pointer rounded-full border border-[#8fb8ff]/25 bg-[#0e1730]/85 px-5 text-sm transition hover:border-[#8fb8ff]/50 motion-reduce:hidden";

const sprocketClass =
  "before:absolute before:inset-x-0 before:top-[5px] before:h-[5px] before:bg-[repeating-linear-gradient(90deg,rgba(143,184,255,0.22)_0_14px,transparent_14px_32px)] after:absolute after:inset-x-0 after:bottom-[5px] after:h-[5px] after:bg-[repeating-linear-gradient(90deg,rgba(143,184,255,0.22)_0_14px,transparent_14px_32px)]";

export default function Gallery() {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const hovered = useRef<boolean[]>([false, false]);
  const stopped = useRef(false);
  const isOpen = open !== null;

  useEffect(() => {
    stopped.current = paused || isOpen;
  }, [paused, isOpen]);

  useEffect(() => {
    const film = filmRef.current;
    if (!film || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reels = Array.from(film.querySelectorAll<HTMLDivElement>("[data-reel]"));
    const x = reels.map((_, i) => i * 170);
    const speed = reels.map(() => 0);
    let last = 0;
    let lastY: number | undefined;
    let boost = 0;
    let frame = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;

      
      const box = film.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) {
        lastY = undefined;
        return;
      }

      const y = window.scrollY;
      const velocity = Math.min(220, (Math.abs(y - (lastY ?? y)) / Math.max(dt, 0.016)) * 0.15);
      lastY = y;
      boost = boost * 0.92 + velocity * 0.08;

      reels.forEach((reel, i) => {
        const target = stopped.current || hovered.current[i] ? 0 : 32 + boost;
        speed[i] += (target - speed[i]) * Math.min(1, dt * 6);
        const loop = reel.scrollWidth / 2;
        const next = x[i] + (i % 2 ? -1 : 1) * speed[i] * dt;
        x[i] = ((next % loop) + loop) % loop;
        reel.style.transform = `translateX(${-x[i]}px)`;
      });
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const close = () => {
    setOpen(null);
    openerRef.current?.focus({ preventScroll: true });
  };
  const step = (d: number) =>
    setOpen((at) => (at === null ? at : (at + d + PHOTOS.length) % PHOTOS.length));

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader index="07" eyebrow="GALLERY" title="Moments from the lab" headingId="gallery-heading" />
        <div className="-mt-6 mb-4 flex justify-end">
          <button type="button" className={`${pauseClass} ${paused ? "border-[#ffc93c]! bg-[#ffc93c]! font-semibold text-[#080c17]" : ""}`} aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>

      <div ref={filmRef} className="flex flex-col gap-3.5">
        {ROWS.map((row, i) => (
          <div
            key={i}
            className={`group/lane relative overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:overflow-x-auto ${sprocketClass}`}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") hovered.current[i] = true;
            }}
            onPointerLeave={() => (hovered.current[i] = false)}
            onFocus={() => (hovered.current[i] = true)}
            onBlur={() => (hovered.current[i] = false)}
          >
            <div data-reel className="flex w-max gap-[18px] pr-[18px] will-change-transform">
              
              {[...row, ...row].map((photo, j) => {
                const copy = j >= row.length;
                return (
                  <button
                    key={j}
                    type="button"
                    className="relative h-[150px] max-w-[62vw] shrink-0 cursor-pointer overflow-hidden rounded-[18px] border border-[#8fb8ff]/35 bg-[#0e1936] transition duration-300 group-hover/lane:opacity-50 hover:scale-[1.04] hover:border-(--c) hover:opacity-100! focus-visible:scale-[1.04] focus-visible:border-(--c) focus-visible:opacity-100! focus-visible:-outline-offset-4! md:h-[230px] md:rounded-3xl"
                    style={{ ...colorOf(photo), width: photo.width }}
                    aria-label={`Open photo ${photo.n}`}
                    aria-hidden={copy || undefined}
                    tabIndex={copy ? -1 : undefined}
                    onClick={(e) => {
                      openerRef.current = e.currentTarget;
                      setOpen(PHOTOS.indexOf(photo));
                    }}
                  >
                    <PhotoArt photo={photo} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {open !== null && (
        <PhotoViewer photo={PHOTOS[open]} onStep={step} onClose={close} />
      )}
    </section>
  );
}
