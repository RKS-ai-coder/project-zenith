"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import type { ExecutiveMember } from "@/data/team";
import { InstagramIcon, LinkedInIcon } from "./TeamIcons";

interface ExecutiveBodyCardProps {
  member: ExecutiveMember;
  onOpen: (member: ExecutiveMember, trigger: HTMLElement) => void;
}

export default function ExecutiveBodyCard({
  member,
  onOpen,
}: ExecutiveBodyCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(member.photo) && !imgFailed;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if ((e.target as HTMLElement).closest("[data-social-actions]")) return;
    e.preventDefault();
    onOpen(member, e.currentTarget);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View profile for ${member.fullName}`}
      onPointerMove={handlePointerMove}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-social-actions]")) return;
        onOpen(member, e.currentTarget);
      }}
      onKeyDown={handleKeyDown}
      className="group relative flex min-h-[340px] cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-[#8fb8ff]/16 bg-[#0c1224] p-[18px] select-none transition-[transform,border-color,box-shadow] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#ffc93c]/48 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c] sm:min-h-[365px]"
    >
      {/* Full-bleed photo OR unified cobalt-navy CAD substrate */}
      <div
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(143, 184, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(143, 184, 255, 0.06) 1px, transparent 1px), radial-gradient(circle at 68% 22%, rgba(47, 91, 255, 0.28), transparent 62%), linear-gradient(155deg, #121c38 0%, #090e1c 100%)",
          backgroundSize: "28px 28px, 28px 28px, 100% 100%, 100% 100%",
        }}
        className="pointer-events-none absolute inset-0"
      >
        {showImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt={member.fullName}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
          />
        )}
      </div>

      {/* Cursor-tracking specular sheen */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 35%), rgba(255, 201, 60, 0.16), rgba(143, 184, 255, 0.08) 42%, transparent 70%)",
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      {/* Multi-stop dark bottom readability scrim */}
      {showImage && (
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to top, rgba(7, 11, 22, 0.96) 0%, rgba(7, 11, 22, 0.84) 28%, rgba(7, 11, 22, 0.34) 52%, rgba(7, 11, 22, 0.12) 76%, rgba(7, 11, 22, 0.28) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      {/* Top row: Upper-left ENIG Gold role tag & Upper-right frosted-glass branch pill */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#ffc93c] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#070b16] uppercase shadow-[0_6px_16px_rgba(0,0,0,0.35)]">
          {member.tag}
        </span>

        <span className="rounded-full border border-[#8fb8ff]/32 bg-[#070b16]/60 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#f5f7fc] uppercase backdrop-blur-md">
          {member.branch}
        </span>
      </div>

      {/* Bottom row: Name + comic quote on left, LinkedIn & Instagram on right */}
      <div className="relative z-10 mt-auto flex items-end justify-between gap-3 pt-16">
        <div className="pointer-events-none min-w-0 flex-1 pr-2">
          <h3 className="font-display text-xl font-bold leading-[1.15] tracking-[-0.02em] text-[#f5f7fc]">
            {member.name}
          </h3>
          <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-[1.45] text-[#dbe4ff]/88">
            “{member.quote}”
          </p>
        </div>

        <div
          data-social-actions=""
          className="flex shrink-0 items-center gap-2"
        >
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-[#8fb8ff]/28 bg-[#0c1224]/75 text-[#dbe4ff] backdrop-blur-md transition-[transform,color,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#ffc93c] hover:bg-[#ffc93c] hover:text-[#070b16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
          >
            <LinkedInIcon size={15} />
          </a>
          <a
            href={member.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} Instagram`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-[#8fb8ff]/28 bg-[#0c1224]/75 text-[#dbe4ff] backdrop-blur-md transition-[transform,color,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#ffc93c] hover:bg-[#ffc93c] hover:text-[#070b16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
          >
            <InstagramIcon size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}
