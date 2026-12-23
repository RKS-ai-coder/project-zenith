import type { CSSProperties } from "react";
import Image from "next/image";

export const KINDS = {
  workshop: { label: "Workshops", color: "#8fb8ff", path: "M20 75H45V30H70V75H95V30H120V75H140" },
  competition: { label: "Competitions", color: "#ffc93c", path: "M45 25h70v50H45zM60 25V12M80 25V12M100 25V12M60 75v13M80 75v13M100 75v13" },
  lab: { label: "Lab", color: "#ff9f1c", path: "M20 60C35 20 55 20 70 60S105 100 120 60S135 40 140 45" },
  fest: { label: "Fests", color: "#f4f7fa", path: "M20 70H50L65 45H105L120 70H140M80 45V20" },
};

type Kind = keyof typeof KINDS;
// add src to the image path inside the public folder like "/gallery/1.jpg" 
export type Photo = { n: number; kind: Kind; width: number; src?: string };

export const ROWS: Photo[][] = [
  [
    { n: 1, kind: "workshop", width: 340 },
    { n: 2, kind: "competition", width: 260 },
    { n: 3, kind: "lab", width: 420 },
    { n: 4, kind: "fest", width: 300 },
    { n: 5, kind: "workshop", width: 360 },
    { n: 6, kind: "competition", width: 280 },
  ],
  [
    { n: 7, kind: "lab", width: 270 },
    { n: 8, kind: "fest", width: 400 },
    { n: 9, kind: "workshop", width: 290 },
    { n: 10, kind: "competition", width: 350 },
    { n: 11, kind: "lab", width: 250 },
    { n: 12, kind: "fest", width: 380 },
  ],
];


export const PHOTOS = ROWS.flat();

export function PhotoArt({ photo }: { photo: Photo }) {
  if (photo.src) {
    return <Image src={photo.src} alt="" fill sizes="(max-width: 768px) 100vw, 960px" className="object-cover" />;
  }

  return (
    <span className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,rgba(47,91,255,0.3),transparent_60%),linear-gradient(155deg,#12214f,#0b1020)]">
      <b className="font-mono-tech absolute left-3.5 top-3 whitespace-nowrap text-[11px] font-medium tracking-[0.1em] text-[#f4f7fa]">[PHOTO {photo.n}]</b>
      <svg
        viewBox="0 0 160 100"
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-3/5 w-[min(62%,240px)] -translate-x-1/2 -translate-y-1/2 fill-none stroke-(--c) stroke-[1.8] opacity-70 [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path d={KINDS[photo.kind].path} />
      </svg>
    </span>
  );
}

export const colorOf = (photo: Photo) => ({ "--c": KINDS[photo.kind].color }) as CSSProperties;
