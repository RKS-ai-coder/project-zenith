"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logoImg from "@/assets/images/logo.jpeg";
import { useSiliconFab } from "@/components/background/SiliconFabContext";
import { InstagramIcon, LinkedInIcon } from "@/components/sections/team/TeamIcons";
import { copyTextSafely } from "@/components/sections/contact/contactUtils";
import "@/components/sections/contact/contactFooter.css";
import PineGorgeSquall from "./PineGorgeSquall";

const EXPLORE_LINKS = [
  { label: "Domains", href: "#domains" },
  { label: "Projects", href: "#projects" },
  { label: "Events", href: "#events" },
  { label: "Achievements", href: "#achievements" },
] as const;

const CLUB_LINKS = [
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

const CLUB_EMAIL = "shortcircuit978@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/company/short-circuit-nitr";
const INSTAGRAM_URL = "https://www.instagram.com/shortcircuit.nitr";
const RING_RADIUS = 16;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Footer() {
  const { showToast } = useSiliconFab();
  const [bursting, setBursting] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleTraceBurst = () => {
    setBursting(false);
    requestAnimationFrame(() => setBursting(true));
    window.setTimeout(() => setBursting(false), 1150);
  };

  const handleFooterEmailClick = () => {
    if (copyTextSafely(CLUB_EMAIL)) {
      showToast(`COPIED: ${CLUB_EMAIL}`);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - scrollRatio);

  return (
    <footer id="footer" className="sc-footer">
      {/* Clean Open Top PCB Trace Divider */}
      <div
        onClick={handleTraceBurst}
        role="button"
        tabIndex={0}
        aria-label="Fire signal pulse across footer trace"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTraceBurst();
          }
        }}
        className="sc-cf-focus relative h-5 w-full cursor-pointer select-none"
      >
        <svg
          viewBox="0 0 1000 20"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M0 10 H410 L420 4 H580 L590 10 H1000"
            fill="none"
            stroke="rgba(143, 184, 255, 0.2)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 10 H410 L420 4 H580 L590 10 H1000"
            fill="none"
            stroke="#ffc93c"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ filter: "drop-shadow(0 0 6px rgba(255, 201, 60, 0.72))" }}
            className={`sc-footer-trace-glow ${bursting ? "is-burst" : ""}`}
          />
        </svg>
      </div>

      {/* Open 4-Column Footer */}
      <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-10 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.78fr_0.78fr_1.15fr] lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="flex flex-col items-start gap-3.5">
            <a
              href="#home"
              className="sc-cf-focus inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#f5f7fc]"
            >
              <Image
                src={logoImg}
                alt="Short Circuit logo"
                width={34}
                height={34}
                className="h-8.5 w-8.5 shrink-0 rounded-full bg-white object-cover ring-1 ring-white/25"
              />
              <span>
                Short <span className="text-[#ffc93c]">Circuit</span>
              </span>
            </a>

            <p className="max-w-[34ch] text-sm leading-relaxed text-[#9aa7c7]">
              “Amplify ideas, filter limitations, transmit innovation.”
            </p>
          </div>

          {/* Column 2 — Explore */}
          <div>
            <h3 className="mb-3.5 font-display text-xs font-semibold tracking-[0.14em] text-[#f4f7fa]/90 uppercase">
              Explore
            </h3>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="sc-footer-link sc-cf-focus text-[#9aa7c7]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Club */}
          <div>
            <h3 className="mb-3.5 font-display text-xs font-semibold tracking-[0.14em] text-[#f4f7fa]/90 uppercase">
              Club
            </h3>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
              {CLUB_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="sc-footer-link sc-cf-focus text-[#9aa7c7]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Find Us */}
          <div className="flex flex-col gap-2 text-sm text-[#9aa7c7]">
            <h3 className="mb-1.5 font-display text-xs font-semibold tracking-[0.14em] text-[#f4f7fa]/90 uppercase">
              Find Us
            </h3>
            <p className="font-medium text-[#dbe4ff]">
              VLSI &amp; Electronics Club
            </p>
            <p>NIT Rourkela, Odisha 769008</p>
            <a
              href={`mailto:${CLUB_EMAIL}`}
              onClick={handleFooterEmailClick}
              className="sc-cf-focus mt-1 inline-block w-fit border-b border-dashed border-[#ffc93c]/75 pb-0.5 font-mono text-xs text-[#ffc93c] transition-colors hover:border-[#ffc93c] hover:text-[#ffd766]"
            >
              {CLUB_EMAIL}
            </a>
          </div>
        </div>

        {/* Bottom Sign-Off Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#8fb8ff]/14 pt-6 font-mono text-xs text-[#9aa7c7]">
          <p>© 2026 Short Circuit · NIT Rourkela.</p>

          <div className="flex items-center gap-3">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Short Circuit LinkedIn"
              className="sc-cf-focus inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#8fb8ff]/22 bg-[#0c1224] text-[#dbe4ff] transition-colors hover:border-[#ffc93c] hover:text-[#ffc93c]"
            >
              <LinkedInIcon size={15} />
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Short Circuit Instagram"
              className="sc-cf-focus inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#8fb8ff]/22 bg-[#0c1224] text-[#dbe4ff] transition-colors hover:border-[#ffc93c] hover:text-[#ffc93c]"
            >
              <InstagramIcon size={15} />
            </a>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="sc-cf-focus relative inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-[#0c1224] text-[#dbe4ff] transition-colors hover:text-[#ffc93c]"
            >
              <svg
                width="38"
                height="38"
                viewBox="0 0 38 38"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -rotate-90"
              >
                <circle
                  cx="19"
                  cy="19"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(143, 184, 255, 0.18)"
                  strokeWidth="2"
                />
                <circle
                  cx="19"
                  cy="19"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#ffc93c"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="relative z-10"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <PineGorgeSquall />
    </footer>
  );
}
