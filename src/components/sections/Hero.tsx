"use client";

import { motion } from "motion/react";
import heroImg from "../../Images/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#051020] via-[#092040] to-[#0d305c] text-white"
    >
      {/* Looping Background PCB Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={heroImg.src}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[66%_45%] sm:object-[60%_50%] md:object-center"
      >
        <source src="/images/HeroVid.mp4" type="video/mp4" />
      </video>

      {/* Contrast Scrims (balanced vertical scrim on mobile, left-focused on desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#040c18]/40 md:bg-transparent md:bg-gradient-to-r md:from-[#040c18]/95 md:via-[#051020]/5 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#040c18]/95 via-[#040c18]/25 to-[#040c18]/65 md:via-transparent md:to-[#040c18]/45"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pt-24 pb-8 sm:px-10 sm:pt-32 sm:pb-12 lg:px-14">
        <div aria-hidden="true" />

        {/* Left-aligned Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto py-8"
        >
          <h1 className="text-6xl font-bold tracking-tight leading-[0.94] sm:text-7xl md:text-8xl lg:text-[6.25rem]">
            <span className="block text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)]">
              Short
            </span>
            <span className="block text-[#7BC4FA] drop-shadow-[0_6px_28px_rgba(123,196,250,0.22)]">
              Circuit
            </span>
          </h1>
        </motion.div>

        {/* Bottom Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          {/* Bottom-left: geometric accent + club description */}
          <div className="max-w-sm">
            <div className="mb-3 flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 border border-[#D4A74A]/90" />
              <span className="h-px w-16 bg-[#7BC4FA]/45" />
            </div>
            <p className="text-xs leading-relaxed text-slate-300/90 sm:text-sm">
              The official electronics club of NIT Rourkela — building embedded
              systems, robotics, and custom hardware from circuit to silicon.
            </p>
          </div>

          {/* Bottom-right: mirrored geometric accent + club label */}
          <div className="self-start text-left sm:self-end sm:text-right">
            <div
              className="mb-3 flex items-center gap-2 sm:justify-end"
              aria-hidden="true"
            >
              <span className="h-px w-16 bg-[#7BC4FA]/45" />
              <span className="h-2.5 w-2.5 border border-[#D4A74A]/90" />
            </div>
            <p className="text-xs font-medium tracking-[0.22em] text-slate-200/90 uppercase sm:text-sm">
              Electronics Club
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
