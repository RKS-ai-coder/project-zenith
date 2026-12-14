"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

const events = [
  { title: "PCB Design & Analog Circuit Design Workshop", copy: "Hands-on schematic design, PCB layout and analog circuit design with industry-standard tools.", date: "October", status: "Upcoming" },
  { title: "VLSI Guest Lecture Series", copy: "Expert-led conversations on the newest ideas, careers and research shaping chip design.", date: "February", status: "Upcoming" },
  { title: "Circuit Heist", copy: "Our flagship hardware hackathon at Innovision, open to builders from NIT Rourkela and beyond.", date: "March", status: "Flagship" },
  { title: "Verilog Design Contest", copy: "A competitive-programming-style sprint focused on Verilog, RTL and digital design.", date: "April", status: "Upcoming" },
];

const achievements = [
  ["01", "National Robotics Challenge", "Podium finish for an autonomous navigation system built from the ground up."],
  ["02", "Best Hardware Build", "Recognised for a compact, reliable embedded solution at a national hackathon."],
  ["03", "Open-source milestone", "Released reusable electronics resources for student makers and first-time builders."],
  ["04", "Community impact", "Mentored hundreds of students through workshops, build nights and technical sessions."],
];

function getEventStatus(date: string) {
  const now = new Date();
  const eventMonth = getAcademicMonthPosition(date);
  const currentMonth = (now.getMonth() + 6) % 12;
  return eventMonth < currentMonth ? "Completed" : "Upcoming";
}

// Academic calendar: July = 1 and June = 12.
function getAcademicMonthPosition(date: string) {
  const months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  const calendarMonth = months.findIndex((month) => date.toLowerCase().startsWith(month));
  return calendarMonth < 0 ? 0 : (calendarMonth + 6) % 12;
}

const orderedEvents = [...events].sort(
  (a, b) => getAcademicMonthPosition(a.date) - getAcademicMonthPosition(b.date),
);

function VaultCard({ item, index, progress }: { item: string[]; index: number; progress: MotionValue<number> }) {
  const [isPhone, setIsPhone] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const center = .17 + index * (.66 / (achievements.length - 1));
  const travel = isPhone ? 7 : 27;
  const target = index % 2 === 0 ? -travel : travel;
  const opacity = useTransform(progress, [center - .17, center - .085, center, center + .085, center + .17], [0, .38, 1, .38, 0]);
  const scale = useTransform(progress, [center - .17, center, center + .17], [.66, 1, .66]);
  const x = useTransform(progress, [center - .17, center, center + .17], [`${-target * .45}vw`, `${target}vw`, `${target * .45}vw`]);
  const y = useTransform(progress, [center - .17, center, center + .17], [index % 2 === 0 ? 55 : -45, 0, index % 2 === 0 ? -45 : 55]);
  const [number, title, copy] = item;
  return (
    <motion.article style={{ opacity, scale, x, y }} className={`vault-card vault-card-${index + 1} absolute left-1/2 top-1/2 flex h-[390px] w-[88vw] max-w-[590px] -translate-x-1/2 -translate-y-1/2 flex-col rounded-2xl p-4 text-[#091020] shadow-2xl sm:h-[480px] sm:w-[min(86vw,590px)] sm:p-7`}>
      <div className="flex justify-between font-mono text-[10px] font-semibold tracking-[.22em]"><span>AWD-{number}</span><span>[2026]</span></div>
      <div className="my-3 h-[190px] shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[linear-gradient(145deg,#737b8e,#aab0bd)] p-3 sm:my-4 sm:h-[270px] sm:p-4"><div className="flex h-full items-center justify-center font-mono text-[9px] text-white/70 sm:text-[10px]">[Achievement image or certificate]</div></div>
      <h3 className="text-lg font-bold sm:text-2xl">{title}</h3><p className="mt-1 line-clamp-3 text-[11px] leading-4 opacity-75 sm:mt-2 sm:text-sm sm:leading-5">{copy}</p>
    </motion.article>
  );
}

const GATE_TRACES = [
  { d: "M 0 130 H 190 L 265 205 H 430 L 520 295 H 600", color: "#7BC4FA", duration: 3.1, delay: 0 },
  { d: "M 0 215 H 145 L 220 290 H 395 L 470 365 H 600", color: "#F5D565", duration: 3.8, delay: 0.9 },
  { d: "M 0 340 H 210 L 270 400 H 460 L 500 440 H 600", color: "#7BC4FA", duration: 2.7, delay: 0.4 },
  { d: "M 0 465 H 250 L 305 450 H 600", color: "#F5D565", duration: 2.4, delay: 1.3 },
  { d: "M 0 595 H 170 L 245 520 H 430 L 500 450 H 600", color: "#7BC4FA", duration: 3.4, delay: 0.7 },
  { d: "M 0 725 H 200 L 285 640 H 445 L 535 550 H 600", color: "#F5D565", duration: 4.0, delay: 1.6 },
  { d: "M 95 0 V 90 L 165 160 H 360 L 445 245 V 390 L 505 450 H 600", color: "#7BC4FA", duration: 4.2, delay: 0.2 },
  { d: "M 135 900 V 790 L 210 715 H 390 L 480 625 V 515 L 545 450 H 600", color: "#7BC4FA", duration: 3.9, delay: 1.1 },
];

const GATE_VIAS: [number, number, string][] = [
  [190, 130, "#F5D565"],
  [430, 205, "#7BC4FA"],
  [220, 290, "#7BC4FA"],
  [395, 290, "#F5D565"],
  [270, 400, "#7BC4FA"],
  [250, 465, "#F5D565"],
  [245, 520, "#7BC4FA"],
  [430, 520, "#F5D565"],
  [285, 640, "#7BC4FA"],
  [360, 160, "#F5D565"],
  [390, 715, "#7BC4FA"],
];

function GatePcbTraces({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 600 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${
        side === "right" ? "-scale-x-100" : ""
      }`}
    >
      {/* Base copper/cobalt PCB traces */}
      <g fill="none" stroke="rgba(123, 196, 250, 0.22)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {GATE_TRACES.map((trace, idx) => (
          <path key={idx} d={trace.d} />
        ))}
      </g>

      {/* Subtle IC pad outlines on PCB */}
      <g fill="rgba(7, 20, 42, 0.7)" stroke="rgba(123, 196, 250, 0.28)" strokeWidth="1.4">
        <rect x="135" y="375" width="54" height="54" rx="6" />
        <rect x="295" y="125" width="44" height="44" rx="5" />
        <rect x="295" y="705" width="44" height="44" rx="5" />
      </g>

      {/* Gold & cyan solder vias */}
      {GATE_VIAS.map(([cx, cy, ringColor], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="5.5" fill="#07152b" stroke={ringColor} strokeWidth="1.8" />
          <circle cx={cx} cy={cy} r="1.8" fill={ringColor} />
        </g>
      ))}

      {/* Animated light pulses ("signal lights") traveling along traces */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {GATE_TRACES.map((trace, idx) => (
          <motion.path
            key={`pulse-${idx}`}
            d={trace.d}
            pathLength={1}
            stroke={trace.color}
            strokeWidth="3.2"
            strokeDasharray="0.11 0.89"
            initial={{ strokeDashoffset: 0.2 }}
            animate={{ strokeDashoffset: -0.8 }}
            transition={{
              duration: trace.duration,
              delay: trace.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ filter: `drop-shadow(0 0 6px ${trace.color})` }}
          />
        ))}
      </g>
    </svg>
  );
}

function ProgressDot({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const center = .17 + index * (.66 / (achievements.length - 1));
  const width = useTransform(progress, [center - .14, center, center + .14], [10, 34, 10]);
  const backgroundColor = useTransform(progress, [center - .14, center, center + .14], ["#596171", "#f5bd37", "#596171"]);
  return <motion.span style={{ width, backgroundColor }} className="h-2.5 rounded-full" />;
}

export default function Events() {
  const [isPhone, setIsPhone] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const eventsRef = useRef<HTMLElement>(null);
  const gateRef = useRef<HTMLElement>(null);
  const achievementsRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: eventsRef, offset: ["start start", "end end"] });
  const { scrollYProgress: gateProgress } = useScroll({ target: gateRef, offset: ["start start", "end end"] });
  const { scrollYProgress: achievementsProgress } = useScroll({ target: achievementsRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 0.82], ["0%", isPhone ? "-93%" : "-71%"]);
  const rail = useTransform(scrollYProgress, [0, 0.82], ["0%", "100%"]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.055, 0.11], [1, 0, 0]);
  const introX = useTransform(scrollYProgress, [0, 0.11], ["0%", "-18%"]);
  const leftGate = useTransform(gateProgress, [0, .28, .75, 1], ["0%", "0%", "-101%", "-101%"]);
  const rightGate = useTransform(gateProgress, [0, .28, .75, 1], ["0%", "0%", "101%", "101%"]);
  const gateLabel = useTransform(gateProgress, [0, .24, .48], [1, 1, 0]);
  const lockScale = useTransform(gateProgress, [0, .26, .48], [1, 1.08, 0.88]);
  const lockRotate = useTransform(gateProgress, [0, .35], [0, 45]);
  const vaultGlow = useTransform(gateProgress, [0, .35, .8], [0, .25, 1]);

  return (
    <div className="circuit-vault text-white">
      <section id="events" ref={eventsRef} className="relative h-[460vh]">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-6 pb-8 pt-24 sm:px-10 lg:px-14">
          <div className="mx-auto flex w-full max-w-7xl items-start justify-between font-mono text-[10px] uppercase tracking-[.28em] text-slate-400 sm:text-xs">
            <div><span className="text-[#F5D565]">04 / Events</span><p className="mt-3 normal-case tracking-normal">4 upcoming · scroll to explore</p></div>
            <span className="hidden text-right sm:block">Short Circuit<br />NIT Rourkela</span>
          </div>
          <div className="mx-auto flex w-full max-w-7xl flex-1 items-center">
            <motion.div style={{ opacity: introOpacity, x: introX }} className="w-[76vw] shrink-0 pr-10 sm:w-[42vw] lg:w-[34vw]">
              <p className="mb-4 font-mono text-xs uppercase tracking-[.3em] text-[#F5D565]">Signal detected</p>
              <h2 className="text-5xl font-semibold tracking-tight sm:text-7xl">Events<span className="text-[#7BC4FA]">.</span></h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Follow the trace through workshops, competitions and nights spent turning ideas into working hardware.</p>
              <p className="mt-9 font-mono text-[10px] uppercase tracking-[.32em] text-slate-300">Scroll to explore →</p>
            </motion.div>
            <motion.div style={{ x }} className="flex shrink-0 items-center gap-5 pr-[20vw] will-change-transform">
              {orderedEvents.map((event, index) => {
                const status = getEventStatus(event.date);
                return (
                <article key={event.title} className="event-card relative flex h-[52vh] min-h-[360px] w-[82vw] max-w-[520px] shrink-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/15 p-5 shadow-2xl sm:h-[55vh] sm:min-h-[430px] sm:w-[54vw] sm:rounded-[2.25rem] sm:p-9 lg:w-[42vw]">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[.24em]"><span>Event {String(index + 1).padStart(2, "0")}</span><span className={`rounded-full px-3 py-1 ${status === "Completed" ? "bg-slate-200 text-slate-700" : "bg-[#F5D565] text-[#091327]"}`}>● {status}</span></div>
                  <div className="my-auto"><h3 className="max-w-md text-xl font-semibold leading-tight sm:text-4xl">{event.title}</h3><p className="mt-4 max-w-md text-xs leading-5 text-blue-50/75 sm:mt-5 sm:text-base sm:leading-7">{event.copy}</p></div>
                  <p className="font-mono text-[10px] uppercase tracking-[.25em] text-blue-100/80">Date · {event.date}</p>
                  <span aria-hidden className="absolute -bottom-12 right-4 text-[11rem] font-bold leading-none text-white/[.07]">{index + 1}</span>
                </article>
                );
              })}
            </motion.div>
          </div>
          <div className="mx-auto flex w-full max-w-7xl items-center gap-5 font-mono text-[10px] tracking-[.2em] text-slate-400"><span>01</span><div className="relative h-px flex-1 bg-white/15"><motion.div style={{ width: rail }} className="absolute inset-y-0 left-0 bg-[#F5D565]" /></div><span>GATE</span></div>
        </div>
      </section>

      <section id="achievements" ref={gateRef} className="relative h-[240vh] scroll-mt-0 bg-[#050a16]">
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Chamber Revealed Behind Gates */}
          <motion.div
            style={{ opacity: vaultGlow }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(47,91,255,0.45)_0%,rgba(123,196,250,0.12)_28%,transparent_62%)]"
          />
          <motion.div
            style={{ opacity: vaultGlow }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center"
          >
            <span className="h-px w-32 bg-gradient-to-r from-transparent via-[#F5D565]/70 to-transparent sm:w-48" />
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.42em] text-[#7BC4FA] sm:text-xs">
              Archive Unlocked
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-slate-400">
              Entering Milestones &amp; Awards
            </p>
            <span className="h-px w-32 bg-gradient-to-r from-transparent via-[#7BC4FA]/50 to-transparent sm:w-48" />
          </motion.div>

          {/* Left Gate Door (Blue PCB with Signal Light Pulses) */}
          <motion.div
            style={{ x: leftGate }}
            className="vault-door vault-door-left absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden"
          >
            <GatePcbTraces side="left" />
            {/* Subtle angled silicon sheen & edge bus */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2a64b8]/20 via-transparent to-[#05142e]/45" />
            <div className="pointer-events-none absolute inset-y-16 right-4 hidden w-px bg-gradient-to-b from-transparent via-[#7BC4FA]/40 to-transparent sm:block" />
            {/* Interlocking edge teeth & gold accent */}
            <div className="pointer-events-none absolute top-1/2 right-0 flex -translate-y-1/2 flex-col items-end gap-3">
              <span className="h-8 w-1.5 rounded-l-sm bg-[#7BC4FA]/60 shadow-[0_0_14px_rgba(123,196,250,0.65)]" />
              <span className="h-3 w-2.5 rounded-l-sm bg-[#F5D565]/90 shadow-[0_0_14px_rgba(245,213,101,0.7)]" />
              <span className="h-8 w-1.5 rounded-l-sm bg-[#7BC4FA]/60 shadow-[0_0_14px_rgba(123,196,250,0.65)]" />
            </div>
            {/* Corner technical stamp */}
            <span className="pointer-events-none absolute bottom-20 left-6 hidden font-mono text-[9px] tracking-[0.26em] text-[#8fb8ff]/45 uppercase sm:left-12 sm:block">
              PCB-GATE // 05-A
            </span>
          </motion.div>

          {/* Right Gate Door (Blue PCB with Signal Light Pulses) */}
          <motion.div
            style={{ x: rightGate }}
            className="vault-door vault-door-right absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden"
          >
            <GatePcbTraces side="right" />
            {/* Subtle angled silicon sheen & edge bus */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-[#2a64b8]/20 via-transparent to-[#05142e]/45" />
            <div className="pointer-events-none absolute inset-y-16 left-4 hidden w-px bg-gradient-to-b from-transparent via-[#7BC4FA]/40 to-transparent sm:block" />
            {/* Interlocking edge teeth & gold accent */}
            <div className="pointer-events-none absolute top-1/2 left-0 flex -translate-y-1/2 flex-col items-start gap-3">
              <span className="h-8 w-1.5 rounded-r-sm bg-[#7BC4FA]/60 shadow-[0_0_14px_rgba(123,196,250,0.65)]" />
              <span className="h-3 w-2.5 rounded-r-sm bg-[#F5D565]/90 shadow-[0_0_14px_rgba(245,213,101,0.7)]" />
              <span className="h-8 w-1.5 rounded-r-sm bg-[#7BC4FA]/60 shadow-[0_0_14px_rgba(123,196,250,0.65)]" />
            </div>
            {/* Corner technical stamp */}
            <span className="pointer-events-none absolute right-6 bottom-20 hidden font-mono text-[9px] tracking-[0.26em] text-[#8fb8ff]/45 uppercase sm:right-12 sm:block">
              PCB-GATE // 05-B
            </span>
          </motion.div>

          {/* Gate HUD, Title & Central Silicon Lock */}
          <motion.div
            style={{ opacity: gateLabel }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between px-6 py-16 sm:px-12 sm:py-20"
          >
            {/* Top Telemetry Bar */}
            <div className="flex w-full max-w-7xl items-center justify-between font-mono text-[9px] uppercase tracking-[0.26em] text-[#8fb8ff]/70 sm:text-[10px]">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#F5D565]" />
                SC · SILICON ARCHIVE
              </span>
              <span className="flex items-center gap-2 rounded-full border border-[#7bc4fa]/25 bg-[#091327]/70 px-3 py-1 backdrop-blur-sm">
                <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7bc4fa] shadow-[0_0_12px_rgba(123,196,250,0.9)]" />
                CORE STANDBY
              </span>
            </div>

            {/* Centerpiece Title + Precision Lock */}
            <div className="relative flex w-full max-w-6xl flex-col items-center justify-center">
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.45em] text-[#F5D565]/90 sm:text-xs">
                05 / Silicon Archive
              </p>

              <h2 className="pointer-events-none text-center text-[12vw] font-black uppercase leading-[0.9] tracking-[-0.04em] text-transparent bg-gradient-to-b from-white via-slate-200 to-slate-400/55 bg-clip-text drop-shadow-[0_0_40px_rgba(75,116,255,0.22)] sm:text-[7.5vw] lg:text-[6.25rem]">
                Achievement Vault
              </h2>

              {/* Central Rotating Lock Core */}
              <motion.div
                style={{ scale: lockScale }}
                className="vault-lock relative z-10 mt-6 flex h-40 w-40 items-center justify-center rounded-[2rem] border border-[#7bc4fa]/50 bg-[#060c1a]/90 shadow-[0_0_0_8px_rgba(27,55,125,0.18),0_0_65px_rgba(47,91,255,0.35)] backdrop-blur-md sm:mt-8 sm:h-48 sm:w-48"
              >
                {/* Corner gold micro-accents */}
                <span className="absolute top-3 left-3 h-1.5 w-1.5 rounded-full bg-[#F5D565]/80" />
                <span className="absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-[#F5D565]/80" />
                <span className="absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-[#F5D565]/80" />
                <span className="absolute right-3 bottom-3 h-1.5 w-1.5 rounded-full bg-[#F5D565]/80" />

                <span className="vault-ring absolute inset-2.5 rounded-[1.5rem] border border-dashed border-[#7bc4fa]/45" />
                <motion.span
                  style={{ rotate: lockRotate }}
                  className="vault-ring-reverse absolute inset-5 rounded-[1.15rem] border border-[#F5D565]/30"
                />

                <div className="relative text-center">
                  <span className="chip-core mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-[#7bc4fa]/75 bg-[#0d1c3b] shadow-[0_0_24px_rgba(123,196,250,0.35)] sm:h-14 sm:w-14">
                    <i className="h-4 w-4 rounded-xs border border-[#F5D565]/85 bg-[#F5D565]/15" />
                  </span>
                  <span className="mt-3.5 block font-mono text-[8px] uppercase tracking-[0.22em] text-[#7bc4fa] sm:text-[9px] sm:tracking-[0.26em]">
                    Scroll to Unlock
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Bottom Telemetry Bar */}
            <div className="flex w-full max-w-7xl items-center gap-4 font-mono text-[9px] uppercase tracking-[0.24em] text-[#8fb8ff]/65 sm:text-[10px]">
              <span>01</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#8fb8ff]/10 via-[#7bc4fa]/55 to-[#8fb8ff]/10" />
              <span className="text-[#F5D565]/85">Gate 05</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#8fb8ff]/10 via-[#7bc4fa]/55 to-[#8fb8ff]/10" />
              <span>04</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="achievements-gallery" ref={achievementsRef} className="relative h-[500vh] bg-[#071022]">
        <div className="sticky top-0 h-[100svh] overflow-hidden px-4 pt-20 sm:h-screen sm:px-10 sm:pt-24 lg:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(28deg,transparent_49.85%,rgba(99,132,204,.22)_50%,transparent_50.15%),linear-gradient(-28deg,transparent_49.85%,rgba(99,132,204,.22)_50%,transparent_50.15%),radial-gradient(circle_at_center,rgba(47,85,225,.55),transparent_30%)]" />
          <div className="relative z-10 font-mono"><p className="text-xs uppercase tracking-[.3em] text-[#F5BD37]">05 / Achievements</p><p className="mt-2 text-xs tracking-[.08em] text-slate-400">{achievements.length} milestones & competition wins</p></div>
          <div className="absolute inset-0">{achievements.map((item, index) => <VaultCard key={item[1]} item={item} index={index} progress={achievementsProgress} />)}</div>
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#090f20]/90 px-5 py-3 shadow-xl">
            {achievements.map((item, index) => <ProgressDot key={item[0]} index={index} progress={achievementsProgress} />)}
          </div>
          <span className="absolute bottom-4 right-4 font-mono text-[8px] uppercase tracking-[.18em] text-slate-500 sm:bottom-11 sm:right-10 sm:text-[10px] sm:tracking-[.25em]">Scroll through vault</span>
        </div>
      </section>
    </div>
  );
}
