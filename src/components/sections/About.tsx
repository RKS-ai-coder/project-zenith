"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { aboutContent, aboutStats, type AboutStat } from "@/data/about";

const accent = (color: string) => ({ "--c": color }) as CSSProperties;

const aboutKeyframes = `
@keyframes about-flicker {
  0%   { opacity: 1; transform: translateX(0); }
  15%  { opacity: 0.3; transform: translateX(-2px); }
  30%  { opacity: 1; transform: translateX(2px); }
  45%  { opacity: 0.5; transform: translateX(0); }
  60%  { opacity: 1; transform: translateX(-1px); }
  100% { opacity: 1; transform: translateX(0); }
}`;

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
      setText(stat.value.replace(/\d/g, () => String(Math.floor(Math.random() * 10))));
    }, 45);
  };

  return (
    <li
      onMouseEnter={scramble}
      className="pad group relative flex flex-col gap-1 overflow-hidden rounded-[22px] bg-navy px-7 py-[26px] text-mist transition-[translate,box-shadow] duration-300 after:transition-[background-color,box-shadow] after:duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_var(--c)] hover:after:bg-(--c) hover:after:shadow-[0_0_10px_var(--c)]"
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
    <div className="crest">
      <style>{aboutKeyframes}</style>
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative mx-auto flex max-w-[1280px] flex-col gap-12 px-6 py-32"
      >
        {/* Section label: on hover a signal runs along the rule and lights the end LED */}
        <div className="group flex items-center gap-4 font-mono text-[13px] tracking-[0.16em] text-sky">
          <span className="inline-block group-hover:animate-[about-flicker_0.4s_linear_1]">
            {aboutContent.label}
          </span>
          <span
            aria-hidden="true"
            className="relative h-0.5 flex-1 rounded-sm bg-[linear-gradient(90deg,var(--color-blue2),var(--color-line)_45%)]"
          >
            <span className="absolute top-1/2 left-0 size-1.5 -translate-y-1/2 rounded-full bg-yellow opacity-0 shadow-[0_0_8px_var(--color-yellow)] transition-[left,opacity] duration-0 ease-linear group-hover:left-full group-hover:opacity-100 group-hover:duration-1000" />
          </span>
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full border-2 border-yellow transition-[background-color,box-shadow] duration-300 group-hover:bg-yellow group-hover:shadow-[0_0_10px_var(--color-yellow)] group-hover:delay-1000"
          />
        </div>

        {/* Copy + photo */}
        <div className="flex flex-wrap gap-14">
          <div className="flex flex-[1_1_440px] flex-col gap-6">
            <h2
              id="about-heading"
              className="m-0 font-display text-[clamp(32px,4vw,52px)] leading-[1.1] tracking-[-0.02em]"
            >
              {aboutContent.heading}
            </h2>
            <p className="m-0 max-w-[560px] text-muted">{aboutContent.body}</p>
          </div>

          {/* Hovering the photo "energises" the blob and lights the LED */}
          <div className="group relative isolate flex flex-[1_1_400px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[-13%] right-[-7%] bottom-[8%] left-[18%] -z-10 animate-morph rounded-[42%_58%_55%_45%/52%_44%_56%_48%] bg-navy transition-[scale,box-shadow] duration-500 group-hover:scale-105 group-hover:shadow-[0_0_70px_var(--color-blue2)]"
            />
            <div
              className="pad relative isolate flex min-h-80 flex-[1_1_400px] items-center justify-center overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#25679d,#183e64)] font-mono text-[13px] text-mist after:transition-[background-color,box-shadow] after:duration-300 group-hover:after:bg-(--c) group-hover:after:shadow-[0_0_10px_var(--c)]"
              style={accent("var(--color-yellow)")}
            >
              {aboutContent.photo ? (
                <Image
                  src={aboutContent.photo}
                  alt={aboutContent.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                "[CLUB PHOTO]"
              )}
            </div>
          </div>
        </div>

        {/* Stats: hover lifts the card and lights the corner LED */}
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
          {aboutStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </ul>
      </section>
    </div>
  );
}