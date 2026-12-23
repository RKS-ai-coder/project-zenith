"use client";

import { useEffect, useRef } from "react";
import { colorOf, KINDS, PhotoArt, type Photo } from "./photos";

const buttonClass =
  "min-h-11 cursor-pointer rounded-full border border-[#8fb8ff]/25 bg-[#0e1730]/85 px-5 text-sm transition hover:border-[#8fb8ff]/50";

type Props = {
  photo: Photo;
  onStep: (direction: number) => void;
  onClose: () => void;
};

export default function PhotoViewer({ photo, onStep, onClose }: Props) {
  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    viewerRef.current?.querySelector<HTMLButtonElement>("[data-close]")?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "Tab") {
        e.preventDefault();
        const buttons = Array.from(viewerRef.current?.querySelectorAll("button") ?? []);
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[(i + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  return (
    
    <div
      ref={viewerRef}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#080c17]/94 p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex w-full max-w-[960px] flex-col gap-3.5">
        <div className="relative h-[52vh] overflow-hidden rounded-[28px] md:h-[min(62vh,560px)]" style={colorOf(photo)}>
          <PhotoArt photo={photo} />
        </div>
        <p className="text-[#b8c2dc]">[{KINDS[photo.kind].label}] · [Event name] · [Date]</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={buttonClass} onClick={() => onStep(-1)}>← Previous</button>
          <button type="button" className={buttonClass} onClick={() => onStep(1)}>Next →</button>
          <button type="button" className={buttonClass} onClick={onClose} data-close>Close</button>
        </div>
      </div>
    </div>
  );
}
