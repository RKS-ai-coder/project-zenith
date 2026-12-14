"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSiliconFab } from "@/components/background/SiliconFabContext";
import logoImg from "@/assets/images/logo.jpeg";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Domains", href: "#domains" },
  { label: "Projects", href: "#projects" },
  { label: "Events", href: "#events" },
  { label: "Achievements", href: "#achievements" },
  { label: "Team", href: "#team" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { clkEnabled, effectiveClk, reducedMotion, toggleClk } = useSiliconFab();

  useEffect(() => {
    const syncScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + window.innerHeight * 0.38;
        const ordered = [...elements].sort(
          (a, b) =>
            a.getBoundingClientRect().top + window.scrollY -
            (b.getBoundingClientRect().top + window.scrollY),
        );
        let current = ordered[0]?.id ?? "home";

        for (const section of ordered) {
          const top = section.getBoundingClientRect().top + window.scrollY;
          if (marker >= top) current = section.id;
          else break;
        }

        setActiveId(current);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#8fb8ff]/18 bg-[#080c17]/92 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.88)] backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-[#080c17]/80 via-[#080c17]/35 to-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex w-full max-w-7xl items-center justify-between px-6 transition-[padding] duration-300 sm:px-10 lg:px-14 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight transition-opacity hover:opacity-90"
        >
          <Image
            src={logoImg}
            alt="Short Circuit logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0 rounded-full bg-white object-cover shadow-[0_0_12px_rgba(143,184,255,0.28)] ring-1 ring-white/25"
          />
          <span className="font-display">
            <span className="text-white">Short </span>
            <span className="text-[#8fb8ff]">Circuit</span>
          </span>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <div
          className={`hidden items-center gap-1 rounded-full transition-all duration-300 lg:flex ${
            scrolled
              ? "border border-transparent bg-transparent px-1 py-0 shadow-none"
              : "border border-[#8fb8ff]/18 bg-[#0b1224]/70 px-2.5 py-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.4)] backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.href.slice(1))}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#15244a] text-white ring-1 ring-[#8fb8ff]/25"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-[#ffc93c]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right CLK Toggle, CTA & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleClk}
            disabled={reducedMotion}
            aria-pressed={effectiveClk}
            title={
              reducedMotion
                ? "CLK disabled by reduced-motion preference"
                : "Toggle live PCB signal pulses"
            }
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              effectiveClk
                ? "border-[#8fb8ff]/25 bg-[#0e1730]/90 text-[#8fb8ff] hover:border-[#ffc93c]/45 hover:text-white"
                : "border-white/15 bg-[#0e1730]/90 text-slate-400 hover:border-white/25 hover:text-slate-200"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                effectiveClk ? "bg-[#ffc93c]" : "bg-slate-500"
              }`}
            />
            <span>{clkEnabled && !reducedMotion ? "CLK: ON" : "CLK: OFF"}</span>
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#ffc93c] px-5 py-2 text-sm font-semibold text-[#080c17] shadow-[0_4px_18px_rgba(255,201,60,0.22)] transition hover:bg-[#ffd866] sm:inline-flex"
          >
            Contact us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8fb8ff]/20 bg-[#0e1730]/85 text-slate-100 backdrop-blur-md transition hover:border-[#8fb8ff]/40 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-6 mt-2 rounded-2xl border border-[#8fb8ff]/20 bg-[#0b1224]/95 p-4 shadow-2xl backdrop-blur-xl sm:mx-10 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setActiveId(link.href.slice(1));
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#15244a] text-white"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#ffc93c] px-5 py-2.5 text-sm font-semibold text-[#080c17] transition hover:bg-[#ffd866] sm:hidden"
              >
                Contact us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
