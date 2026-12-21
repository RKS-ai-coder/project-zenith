"use client";

import { useEffect, useRef, useState } from "react";
import type { ExecutiveMember } from "@/data/team";
import { InstagramIcon, LinkedInIcon } from "./TeamIcons";

interface ExecutiveDrawerProps {
  member: ExecutiveMember | null;
  onClose: () => void;
}

export default function ExecutiveDrawer({
  member,
  onClose,
}: ExecutiveDrawerProps) {
  const [failedId, setFailedId] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!member) return;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [member, onClose]);

  const isOpen = member !== null;
  const showImage =
    Boolean(member?.photo) && failedId !== member?.id;

  return (
    <>
      <div
        aria-hidden={!isOpen}
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-[#04070f]/75 backdrop-blur-xs transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="eb-drawer-name"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-[440px] flex-col overflow-y-auto border-l border-[#8fb8ff]/28 bg-[#0c1224] shadow-[-24px_0_60px_rgba(0,0,0,0.65)] transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#8fb8ff]/14 px-6 py-4">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8fb8ff] uppercase">
            EXECUTIVE PROFILE
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#8fb8ff]/28 bg-[#111932] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#dbe4ff] uppercase transition-colors hover:border-[#ffc93c] hover:text-[#ffc93c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc93c]"
          >
            CLOSE
          </button>
        </div>

        {member && (
          <div className="flex flex-1 flex-col gap-4 p-6">
            {/* Portrait or CAD-grid initials fallback */}
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(143, 184, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(143, 184, 255, 0.06) 1px, transparent 1px), linear-gradient(155deg, #131e3d 0%, #090e1c 100%)",
                backgroundSize: "26px 26px, 26px 26px, 100% 100%",
              }}
              className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[18px] border border-[#8fb8ff]/28"
            >
              {showImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={member.photo}
                  alt={member.fullName}
                  onError={() => setFailedId(member.id)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full flex-col items-center justify-center gap-1.5"
                >
                  <span className="font-display text-[56px] font-bold leading-none text-[#dbe4ff]">
                    {member.initials}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#8fb8ff] uppercase">
                    PORTRAIT
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ffc93c] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#070b16] uppercase">
                {member.tag}
              </span>
              <span className="rounded-full border border-[#8fb8ff]/28 bg-[#111932] px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#8fb8ff] uppercase">
                {member.branch}
              </span>
            </div>

            <div>
              <h3
                id="eb-drawer-name"
                className="font-display text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#f5f7fc]"
              >
                {member.fullName}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#9aa7c7]">
                {member.meta}
              </p>
            </div>

            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="inline-flex w-fit items-center break-all rounded-[10px] border border-[#ffc93c]/28 bg-[#ffc93c]/14 px-3.5 py-2 font-mono text-[12.5px] text-[#ffc93c] transition-colors hover:border-[#ffc93c]"
              >
                {member.email}
              </a>
            )}

            <blockquote className="m-0 rounded-r-xl border-l-[3px] border-[#ffc93c] bg-[#111932] px-4 py-3.5 text-[14.5px] leading-[1.6] text-[#dbe4ff]">
              “{member.quote}”
            </blockquote>

            <div className="mt-auto flex flex-col gap-2.5 pt-2">
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#8fb8ff]/28 bg-[#111932] px-4 py-3 font-mono text-xs font-semibold tracking-[0.1em] text-[#f5f7fc] uppercase transition-colors hover:border-[#ffc93c] hover:bg-[#ffc93c] hover:text-[#070b16]"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={member.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#8fb8ff]/28 bg-[#111932] px-4 py-3 font-mono text-xs font-semibold tracking-[0.1em] text-[#f5f7fc] uppercase transition-colors hover:border-[#ffc93c] hover:bg-[#ffc93c] hover:text-[#070b16]"
              >
                <InstagramIcon size={16} />
                <span>Instagram Profile</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
