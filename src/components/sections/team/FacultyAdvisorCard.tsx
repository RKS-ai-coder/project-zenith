"use client";

import { useState } from "react";
import type { FacultyAdvisor } from "@/data/team";

export default function FacultyAdvisorCard({
  advisor,
}: {
  advisor: FacultyAdvisor;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(advisor.photo) && !imgFailed;

  return (
    <article className="relative mb-9 flex flex-col gap-6 overflow-hidden rounded-[22px] border border-[#ffc93c]/32 bg-[#0c1224]/95 p-6 shadow-[0_22px_54px_-26px_rgba(0,0,0,0.85)] min-[681px]:flex-row min-[681px]:items-stretch min-[681px]:gap-7 sm:p-7">
      {/* Gold-to-sky top accent bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#ffc93c] via-[#2f5bff] to-[#8fb8ff]"
      />

      {/* Portrait frame (124x146px) with automatic AM initials fallback */}
      <div
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(143, 184, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(143, 184, 255, 0.06) 1px, transparent 1px), linear-gradient(145deg, #111932, #090e1d)",
          backgroundSize: "20px 20px, 20px 20px, 100% 100%",
        }}
        className="relative h-[146px] w-[124px] shrink-0 overflow-hidden rounded-2xl border-[1.5px] border-[#ffc93c]/55"
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={advisor.photo}
            alt={advisor.name}
            onError={() => setImgFailed(true)}
            className="relative z-10 h-full w-full object-cover object-top"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full flex-col items-center justify-center gap-1"
          >
            <span className="font-display text-3xl font-bold tracking-wider text-[#ffc93c]">
              {advisor.initials}
            </span>
            <span className="font-mono text-[9px] font-medium tracking-[0.16em] text-[#9aa7c7] uppercase">
              FACULTY
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8fb8ff] uppercase">
            {advisor.eyebrow}
          </span>
          <span className="rounded-full bg-[#ffc93c] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#070b16] uppercase">
            {advisor.badge}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#f5f7fc] sm:text-[1.75rem]">
            {advisor.name}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-[#dbe4ff]">
            {advisor.subtitle}
          </p>
        </div>

        <p className="max-w-[78ch] text-[14.5px] leading-[1.65] text-[#9aa7c7]">
          {advisor.copy}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-[#8fb8ff]/14 pt-3 font-mono text-[11.5px] text-[#9aa7c7]">
          <span>Dept: {advisor.department}</span>
          <span aria-hidden="true" className="text-[#8fb8ff]/28">
            |
          </span>
          <span>Institute: {advisor.institute}</span>
          <span aria-hidden="true" className="text-[#8fb8ff]/28">
            |
          </span>
          <span>
            Club Email:{" "}
            <a
              href={`mailto:${advisor.email}`}
              className="text-[#ffc93c] hover:underline hover:underline-offset-4"
            >
              {advisor.email}
            </a>
          </span>
        </div>
      </div>
    </article>
  );
}
