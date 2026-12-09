"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import logoImg from "../../Images/logo.jpeg";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Domains", href: "#domains" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-14"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight transition-opacity hover:opacity-90"
        >
          <Image
            src={logoImg}
            alt="Short Circuit logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0 rounded-full bg-white object-cover shadow-[0_0_12px_rgba(123,196,250,0.3)] ring-1 ring-white/25"
          />
          <span>
            <span className="text-white">Short </span>
            <span className="text-[#7BC4FA]">Circuit</span>
          </span>
        </a>

        {/* Center Glassmorphic Pill Links (Desktop) */}
        <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#09182c]/65 px-3 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-200/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-[#F5D565] px-5 py-2.5 text-sm font-semibold text-[#0B1628] shadow-[0_4px_20px_rgba(245,213,101,0.28)] transition hover:scale-[1.02] hover:bg-[#FAE07D] sm:inline-flex"
          >
            Contact us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#09182c]/70 text-slate-100 backdrop-blur-md transition hover:bg-white/10 lg:hidden"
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
            className="mx-6 mt-1 rounded-2xl border border-white/15 bg-[#071426]/90 p-4 shadow-2xl backdrop-blur-xl sm:mx-10 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#F5D565] px-5 py-2.5 text-sm font-semibold text-[#0B1628] transition hover:bg-[#FAE07D] sm:hidden"
              >
                Contact us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
