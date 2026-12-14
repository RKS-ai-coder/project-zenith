"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { SectionEyebrow } from "@/components/ui/SectionHeader";
import { aboutContent, aboutStats, type AboutStat } from "@/data/about";

const accent = (color: string) => ({ "--c": color }) as CSSProperties;

function StatCard({ stat }: { stat: AboutStat }) {
  const [text, setText] = useState(stat.value);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  const scramble = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timer.current) clearInterval(timer.current);

    let frame = 0;

    timer.current = setInterval(() => {
      frame += 1;

      if (frame > 8) {
        if (timer.current) clearInterval(timer.current);
        setText(stat.value);
        return;
      }

      setText(
        stat.value.replace(/\d/g, () =>
          String(Math.floor(Math.random() * 10)),
        ),
      );
    }, 45);
  };

  return (
    <li
      onMouseEnter={scramble}
      className="pad group relative flex flex-col gap-1 overflow-hidden rounded-[22px] border border-[#8fb8ff]/22 bg-[#0f1a36]/95 px-7 py-[26px] text-[#dbe7ff] shadow-[inset_0_1px_0_rgba(143,184,255,0.12),0_16px_36px_-18px_rgba(0,0,0,0.8)] transition-[translate,box-shadow,border-color] duration-300 after:transition-[background-color,box-shadow] after:duration-300 hover:-translate-y-1 hover:border-(--c)/60 hover:shadow-[0_14px_30px_-14px_var(--c)] hover:after:bg-(--c) hover:after:shadow-[0_0_10px_var(--c)]"
      style={accent(stat.color)}
    >
      <b
        aria-label={stat.value}
        className="font-display text-[40px] leading-[1.4] font-semibold text-(color:--c) tabular-nums"
      >
        <span aria-hidden="true">{text}</span>
      </b>
      <span>{stat.label}</span>
    </li>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto flex w-full max-w-7xl scroll-mt-20 flex-col gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <SectionEyebrow index="01" eyebrow="ABOUT US" />

      <div className="flex flex-wrap gap-14">
          <div className="flex flex-[1_1_440px] flex-col gap-6">
            <div className="flex items-stretch gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
              />
              <h2
                id="about-heading"
                className="m-0 font-display text-4xl font-bold tracking-[-0.03em] text-[#f4f7fa] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]"
              >
                {aboutContent.heading}
              </h2>
            </div>

            <p className="m-0 max-w-[560px] text-muted">
              {aboutContent.body}
            </p>
          </div>

          <div className="group relative isolate flex flex-[1_1_400px]">
            <div
              className="pad relative isolate flex min-h-80 flex-[1_1_400px] items-center justify-center overflow-hidden rounded-[28px] border border-[#8fb8ff]/28 bg-[linear-gradient(145deg,#1a3372,#0e1938)] font-mono text-[13px] text-[#d6e5ff] shadow-[inset_0_1px_0_rgba(143,184,255,0.14),0_20px_44px_-18px_rgba(0,0,0,0.8)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:border-[#ff9f1c]/80 group-hover:shadow-[0_22px_46px_-16px_rgba(255,159,28,0.22)] after:transition-[background-color,box-shadow] after:duration-300 group-hover:after:bg-(--c) group-hover:after:shadow-[0_0_10px_var(--c)]"
              style={accent("#ff9f1c")}
            >
              {/* Optical alignment reticle corner brackets that lock in on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 h-3.5 w-3.5 border-l border-t border-[#8fb8ff]/45 transition-all duration-300 group-hover:left-5 group-hover:top-5 group-hover:border-[#ff9f1c]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 h-3.5 w-3.5 border-b border-l border-[#8fb8ff]/45 transition-all duration-300 group-hover:bottom-5 group-hover:left-5 group-hover:border-[#ff9f1c]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 h-3.5 w-3.5 border-b border-r border-[#8fb8ff]/45 transition-all duration-300 group-hover:bottom-5 group-hover:right-5 group-hover:border-[#ff9f1c]"
              />

              {aboutContent.photo ? (
                <Image
                  src={aboutContent.photo}
                  alt={aboutContent.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              ) : (
                <span className="tracking-[0.14em] text-[#d6e5ff]/85 transition-colors duration-300 group-hover:text-[#ffc93c]">
                  [CLUB PHOTO]
                </span>
              )}
            </div>
          </div>
        </div>

        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
          {aboutStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </ul>
    </section>
  );
}
