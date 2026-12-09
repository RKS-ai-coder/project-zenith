import type { CSSProperties } from "react";
import Image from "next/image";
import { aboutContent, aboutStats } from "../../data/about";

const accent = (color: string) => ({ "--c": color }) as CSSProperties;

export default function About() {
  return (
    <div className="crest">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative mx-auto flex max-w-[1280px] flex-col gap-12 px-6 py-32"
      >
        {/* Section label */}
        <div className="flex items-center gap-4 font-mono text-[13px] tracking-[0.16em] text-sky">
          <span>{aboutContent.label}</span>
          <span
            aria-hidden="true"
            className="h-0.5 flex-1 rounded-sm bg-[linear-gradient(90deg,var(--color-blue2),var(--color-line)_45%)]"
          />
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full border-2 border-yellow"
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

          <div className="relative isolate flex flex-[1_1_400px]">
            {/* Morphing navy blob */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[-13%] right-[-7%] bottom-[8%] left-[18%] -z-10 animate-morph rounded-[42%_58%_55%_45%/52%_44%_56%_48%] bg-navy"
            />
            <div
              className="pad relative isolate flex min-h-80 flex-[1_1_400px] items-center justify-center overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#25679d,#183e64)] font-mono text-[13px] text-mist"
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

        {/* Stats */}
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
          {aboutStats.map((stat) => (
            <li
              key={stat.label}
              className="pad flex flex-col gap-1 rounded-[22px] bg-navy px-7 py-[26px] text-mist"
              style={accent(stat.color)}
            >
              <b className="font-display text-[40px] leading-[1.4] font-semibold text-(color:--c)">
                {stat.value}
              </b>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}