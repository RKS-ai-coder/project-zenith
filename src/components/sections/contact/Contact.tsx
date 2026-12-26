"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent,
} from "react";
import { useSiliconFab } from "@/components/background/SiliconFabContext";
import { InstagramIcon, LinkedInIcon } from "@/components/sections/team/TeamIcons";
import { SectionEyebrow } from "@/components/ui/SectionHeader";
import SignalOscilloscope from "./SignalOscilloscope";
import { copyTextSafely } from "./contactUtils";
import "./contactFooter.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CLUB_EMAIL = "shortcircuit978@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/company/short-circuit-nitr";
const INSTAGRAM_URL = "https://www.instagram.com/shortcircuit.nitr";
const MAPS_URL = "https://maps.google.com/?q=NIT+Rourkela+Odisha+769008";

export default function Contact() {
  const { reducedMotion, showToast } = useSiliconFab();

  const busWrapRef = useRef<HTMLDivElement>(null);
  const via0Ref = useRef<HTMLSpanElement>(null);
  const via1Ref = useRef<HTMLSpanElement>(null);
  const via2Ref = useRef<HTMLSpanElement>(null);
  const via3Ref = useRef<HTMLSpanElement>(null);

  const [emailCopied, setEmailCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [focusedPin, setFocusedPin] = useState<number | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [firingSpark, setFiringSpark] = useState(false);
  const [switchClosed, setSwitchClosed] = useState(false);
  const [showDoneCard, setShowDoneCard] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const [busGeom, setBusGeom] = useState({ top: 18, left: 6, height: 200 });

  // Measure all 4 circular copper via nodes dynamically
  useEffect(() => {
    if (showDoneCard) return;
    const wrap = busWrapRef.current;
    const v0 = via0Ref.current;
    const v3 = via3Ref.current;
    if (!wrap || !v0 || !v3) return;

    const measure = () => {
      const wr = wrap.getBoundingClientRect();
      const r0 = v0.getBoundingClientRect();
      const r3 = v3.getBoundingClientRect();
      const startY = r0.top - wr.top + r0.height / 2;
      const endY = r3.top - wr.top + r3.height / 2;
      const centerX = r0.left - wr.left + r0.width / 2 - 1;
      setBusGeom({
        top: Math.max(0, startY),
        left: Math.max(0, centerX),
        height: Math.max(0, endY - startY),
      });
    };

    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(v0);
    ro.observe(v3);
    measure();

    return () => ro.disconnect();
  }, [showDoneCard]);

  const isNameValid = name.trim().length > 0;
  const isEmailValid = EMAIL_RE.test(email.trim());
  const isMessageValid = message.trim().length >= 4;

  const readyCount = useMemo(() => {
    return (
      (isNameValid ? 1 : 0) +
      (isEmailValid ? 1 : 0) +
      (isMessageValid ? 1 : 0)
    );
  }, [isNameValid, isEmailValid, isMessageValid]);

  const allReady = readyCount === 3;

  const handleInfoCardMove = useCallback((e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      `${(e.clientX - rect.left).toFixed(1)}px`,
    );
    e.currentTarget.style.setProperty(
      "--my",
      `${(e.clientY - rect.top).toFixed(1)}px`,
    );
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (copyTextSafely(CLUB_EMAIL)) {
      setEmailCopied(true);
      showToast(`COPIED: ${CLUB_EMAIL}`);
      window.setTimeout(() => setEmailCopied(false), 1850);
    } else {
      showToast("COPY UNAVAILABLE");
    }
  }, [showToast]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    if (!allReady) {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      window.setTimeout(() => setShaking(false), 420);
      return;
    }

    setSwitchClosed(true);
    setFiringSpark(true);
    showToast("CIRCUIT CLOSED");

    const delay = reducedMotion ? 60 : 560;
    window.setTimeout(() => {
      setFiringSpark(false);
      setShowDoneCard(true);
    }, delay);
  };

  const formattedPayload = useMemo(() => {
    return [
      `To: ${CLUB_EMAIL}`,
      `From: ${name.trim()} <${email.trim()}>`,
      "",
      message.trim(),
    ].join("\n");
  }, [email, message, name]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `[Short Circuit] Message from ${name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    return `mailto:${CLUB_EMAIL}?subject=${subject}&body=${body}`;
  }, [email, message, name]);

  const handleCopyPayload = () => {
    if (copyTextSafely(formattedPayload)) {
      showToast("COPIED: MESSAGE PAYLOAD");
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setAttemptedSubmit(false);
    setSwitchClosed(false);
    setFiringSpark(false);
    setShowDoneCard(false);
    setBurstKey((k) => k + 1);
  };

  const viaClass = (pinIdx: number, isValid: boolean) => {
    if (attemptedSubmit && !isValid) return "is-error";
    if (isValid) return "is-valid";
    if (focusedPin === pinIdx) return "is-focused";
    return "";
  };

  const armClass = (isValid: boolean) => {
    if (attemptedSubmit && !isValid) return "is-error";
    if (isValid) return "is-valid";
    return "";
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 bg-transparent py-20 text-[#f4f7fa] sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Unified Site Section Header matching 01–07 */}
        <div className="group/header mb-12 sm:mb-14">
          <SectionEyebrow index="08" eyebrow="CONTACT" />

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-stretch gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
              />
              <h2
                id="contact-heading"
                className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f4f7fa] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]"
              >
                Let’s close{" "}
                <span
                  className={`text-[#ffc93c] transition-all duration-300 ${
                    showDoneCard
                      ? "drop-shadow-[0_0_22px_rgba(255,201,60,0.48)]"
                      : ""
                  }`}
                >
                  the circuit.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-sm leading-relaxed text-[#b8c2dc] sm:text-base">
              Workshop invite, sponsorship, a project idea, or just a hello.
              Flip the switch and your message is on its way.
            </p>
          </div>
        </div>

        {/* Balanced 2-Column Layout over Live Silicon Fab substrate */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-start">
          {/* ─── Left Column — Direct Channels & Socials ─── */}
          <div className="flex flex-col gap-4">
            {/* R1 (Email Copy) & R2 (Location Map) */}
            <div className="flex flex-col gap-3.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                onPointerMove={handleInfoCardMove}
                className="sc-info-card sc-cf-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl p-4 sm:p-5 text-left"
              >
                <div className="relative z-10 flex min-w-0 items-center gap-3.5">
                  <div className="flex h-12 w-13 shrink-0 flex-col items-center justify-center rounded-xl border border-[#8fb8ff]/20 bg-[#080c17]/90 text-[#ffc93c]">
                    <span className="font-mono text-[9px] font-semibold leading-none tracking-[0.12em]">
                      R1
                    </span>
                    <svg
                      width="28"
                      height="12"
                      viewBox="0 0 28 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="mt-1"
                    >
                      <path d="M1 6 H5 L7.5 2 L11.5 10 L15.5 2 L19.5 10 L22 6 H27" />
                    </svg>
                  </div>

                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#9aa7c7] uppercase">
                      EMAIL
                    </div>
                    <div className="truncate font-mono text-[13px] font-medium text-[#f5f7fc] sm:text-sm">
                      {CLUB_EMAIL}
                    </div>
                  </div>
                </div>

                <span
                  className={`relative z-10 shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    emailCopied
                      ? "border-[#6ee7d8]/55 bg-[#6ee7d8]/15 text-[#6ee7d8]"
                      : "border-[#8fb8ff]/25 bg-[#080c17]/80 text-[#dbe4ff]"
                  }`}
                >
                  {emailCopied ? "COPIED" : "COPY"}
                </span>
              </button>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={handleInfoCardMove}
                className="sc-info-card sc-cf-focus flex w-full items-center justify-between gap-3 rounded-2xl p-4 sm:p-5 text-left"
              >
                <div className="relative z-10 flex min-w-0 items-center gap-3.5">
                  <div className="flex h-12 w-13 shrink-0 flex-col items-center justify-center rounded-xl border border-[#8fb8ff]/20 bg-[#080c17]/90 text-[#8fb8ff]">
                    <span className="font-mono text-[9px] font-semibold leading-none tracking-[0.12em]">
                      R2
                    </span>
                    <svg
                      width="28"
                      height="12"
                      viewBox="0 0 28 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      aria-hidden="true"
                      className="mt-1"
                    >
                      <path d="M2 6 H8 M20 6 H26" />
                      <rect x="8" y="2.5" width="12" height="7" rx="1.2" />
                    </svg>
                  </div>

                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#9aa7c7] uppercase">
                      LOCATION
                    </div>
                    <div className="truncate font-mono text-[13px] font-medium text-[#f5f7fc] sm:text-sm">
                      NIT Rourkela, Odisha 769008
                    </div>
                  </div>
                </div>

                <span className="relative z-10 shrink-0 rounded-full border border-[#8fb8ff]/25 bg-[#080c17]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#dbe4ff] uppercase">
                  MAP ↗
                </span>
              </a>
            </div>

            {/* Social Pill Pair (LinkedIn & Instagram only) */}
            <div className="grid grid-cols-1 gap-3 min-[601px]:grid-cols-2">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sc-cf-focus inline-flex h-[48px] items-center justify-center gap-2.5 rounded-2xl border border-[#8fb8ff]/20 bg-[#0c1224]/85 font-mono text-xs font-medium tracking-[0.1em] text-[#dbe4ff] uppercase backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffc93c]/60 hover:bg-[#ffc93c]/14 hover:text-[#ffc93c]"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sc-cf-focus inline-flex h-[48px] items-center justify-center gap-2.5 rounded-2xl border border-[#8fb8ff]/20 bg-[#0c1224]/85 font-mono text-xs font-medium tracking-[0.1em] text-[#dbe4ff] uppercase backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffc93c]/60 hover:bg-[#ffc93c]/14 hover:text-[#ffc93c]"
              >
                <InstagramIcon size={16} />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* ─── Right Column — Hardware Signal Bus Card ─── */}
          <div className="sc-bus-glass w-full p-6 sm:p-8">
          {/* Header (tx-head) */}
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#8fb8ff]/14 pb-4">
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#f5f7fc] uppercase">
                CH_TX {"//"} SIGNAL BUS
              </div>
              <div className="mt-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#8fb8ff] uppercase">
                ROUTE: DIRECT
              </div>
            </div>

            <SignalOscilloscope
              readyCount={readyCount}
              isClosed={showDoneCard || switchClosed}
              burstKey={burstKey}
            />

            <span
              aria-live="polite"
              className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                showDoneCard
                  ? "border-[#6ee7d8]/50 bg-[#6ee7d8]/15 text-[#6ee7d8]"
                  : allReady
                    ? "border-[#ffc93c]/60 bg-[#ffc93c]/18 text-[#ffc93c]"
                    : "border-[#8fb8ff]/28 bg-[#0c1224]/80 text-[#dbe4ff]"
              }`}
            >
              {readyCount}/3 READY
            </span>
          </div>

          {/* Progressive Vertical PCB Bus Form OR Confirmation Card */}
          {showDoneCard ? (
            <div
              id="done-card"
              className="flex flex-col items-start gap-4 py-4"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#6ee7d8]/45 bg-[#6ee7d8]/15 text-[#6ee7d8]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#6ee7d8] uppercase">
                  CONTINUITY VERIFIED
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.02em] text-[#f5f7fc]">
                  Circuit closed.
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#dbe4ff]">
                  From {name.trim()} → {CLUB_EMAIL}
                </p>
              </div>

              <div className="mt-3 flex w-full flex-wrap gap-2.5">
                <a
                  href={mailtoHref}
                  className="sc-cf-focus inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#ffc93c] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#070b16] uppercase transition-colors hover:bg-[#ffd766]"
                >
                  Open Email ↗
                </a>
                <button
                  type="button"
                  onClick={handleCopyPayload}
                  className="sc-cf-focus inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#8fb8ff]/28 bg-[#111932] px-4 py-2.5 font-mono text-xs font-medium tracking-[0.08em] text-[#dbe4ff] uppercase transition-colors hover:border-[#ffc93c] hover:text-[#ffc93c]"
                >
                  Copy Payload
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="sc-cf-focus inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#8fb8ff]/18 bg-transparent px-4 py-2.5 font-mono text-xs font-medium tracking-[0.08em] text-[#9aa7c7] uppercase transition-colors hover:border-[#8fb8ff]/40 hover:text-[#f5f7fc]"
                >
                  Reset Switch
                </button>
              </div>
            </div>
          ) : (
            <form
              id="c-form"
              noValidate
              onSubmit={handleSubmit}
              className="relative"
            >
              <div ref={busWrapRef} className="relative flex flex-col gap-5">
                {/* Measured vertical PCB bus backbone, gold fill & spark pulse */}
                <div
                  aria-hidden="true"
                  style={{
                    top: `${busGeom.top}px`,
                    left: `${busGeom.left}px`,
                    height: `${busGeom.height}px`,
                  }}
                  className="sc-bus-backbone"
                >
                  <div
                    style={{ height: `${(readyCount / 3) * 100}%` }}
                    className="sc-bus-fill"
                  />
                  <div
                    className={`sc-bus-spark ${firingSpark ? "is-firing" : ""}`}
                  />
                </div>

                {/* PIN_01 — YOUR NAME */}
                <div className="flex items-start gap-3">
                  <div className="mt-[26px] flex shrink-0 items-center">
                    <span
                      ref={via0Ref}
                      aria-hidden="true"
                      className={`sc-c-via ${viaClass(0, isNameValid)}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`sc-c-arm ${armClass(isNameValid)}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <label htmlFor="contact-name" className="text-[#dbe4ff]">
                        YOUR NAME
                      </label>
                      <span className="text-[#9aa7c7]">PIN_01</span>
                    </div>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onFocus={() => setFocusedPin(0)}
                      onBlur={() => setFocusedPin(null)}
                      onChange={(e) => {
                        setName(e.target.value);
                        setBurstKey((k) => k + 1);
                      }}
                      placeholder="Ada Lovelace"
                      className={`sc-cf-focus h-11 w-full rounded-xl border bg-[#070b16]/75 px-3.5 text-sm text-[#f5f7fc] placeholder:text-[#9aa7c7]/55 transition-colors ${
                        attemptedSubmit && !isNameValid
                          ? "border-[#ff6b7a]"
                          : "border-[#8fb8ff]/20 focus:border-[#ffc93c]"
                      }`}
                    />
                  </div>
                </div>

                {/* PIN_02 — YOUR EMAIL */}
                <div className="flex items-start gap-3">
                  <div className="mt-[26px] flex shrink-0 items-center">
                    <span
                      ref={via1Ref}
                      aria-hidden="true"
                      className={`sc-c-via ${viaClass(1, isEmailValid)}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`sc-c-arm ${armClass(isEmailValid)}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <label htmlFor="contact-email" className="text-[#dbe4ff]">
                        YOUR EMAIL
                      </label>
                      <span className="text-[#9aa7c7]">PIN_02</span>
                    </div>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onFocus={() => setFocusedPin(1)}
                      onBlur={() => setFocusedPin(null)}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setBurstKey((k) => k + 1);
                      }}
                      placeholder="you@domain.com"
                      className={`sc-cf-focus h-11 w-full rounded-xl border bg-[#070b16]/75 px-3.5 text-sm text-[#f5f7fc] placeholder:text-[#9aa7c7]/55 transition-colors ${
                        attemptedSubmit && !isEmailValid
                          ? "border-[#ff6b7a]"
                          : "border-[#8fb8ff]/20 focus:border-[#ffc93c]"
                      }`}
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div className="flex items-start gap-3">
                  <div className="mt-[28px] flex shrink-0 items-center">
                    <span
                      ref={via2Ref}
                      aria-hidden="true"
                      className={`sc-c-via ${viaClass(2, isMessageValid)}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`sc-c-arm ${armClass(isMessageValid)}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <label htmlFor="contact-message" className="text-[#dbe4ff]">
                        MESSAGE
                      </label>
                      <span className="text-[#9aa7c7]">
                        {message.trim().length} CHAR
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onFocus={() => setFocusedPin(2)}
                      onBlur={() => setFocusedPin(null)}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setBurstKey((k) => k + 1);
                      }}
                      placeholder="Tell us about your build, event, or inquiry..."
                      className={`sc-cf-focus w-full resize-none rounded-xl border bg-[#070b16]/75 px-3.5 py-2.5 text-sm text-[#f5f7fc] placeholder:text-[#9aa7c7]/55 transition-colors ${
                        attemptedSubmit && !isMessageValid
                          ? "border-[#ff6b7a]"
                          : "border-[#8fb8ff]/20 focus:border-[#ffc93c]"
                      }`}
                    />
                  </div>
                </div>

                {/* Row 4 — Tactile Flip Switch Submit Bar */}
                <div className="flex items-center gap-3 pt-1">
                  <div className="flex shrink-0 items-center">
                    <span
                      ref={via3Ref}
                      aria-hidden="true"
                      className={`sc-c-via ${
                        switchClosed
                          ? "is-valid"
                          : allReady
                            ? "is-focused"
                            : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`sc-c-arm ${
                        switchClosed || allReady ? "is-valid" : ""
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className={`sc-flip-switch sc-cf-focus cursor-pointer ${
                        shaking ? "is-shaking" : ""
                      } ${switchClosed ? "is-closed" : ""}`}
                    >
                      <span aria-hidden="true" className="sc-flip-knob">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                        </svg>
                      </span>
                      <span
                        className={`block font-mono text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                          switchClosed
                            ? "pr-11 text-[#070b16]"
                            : "pl-11 text-[#ffc93c]"
                        }`}
                      >
                        {switchClosed ? "CLOSED" : "SEND SIGNAL"}
                      </span>
                    </button>

                    <div
                      aria-live="polite"
                      className="flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#dbe4ff]"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-colors ${
                          switchClosed
                            ? "bg-[#6ee7d8] shadow-[0_0_8px_#6ee7d8]"
                            : allReady
                              ? "bg-[#ffc93c] shadow-[0_0_8px_#ffc93c]"
                              : "bg-[#8fb8ff]/40"
                        }`}
                      />
                      <span>
                        {switchClosed
                          ? "Closed!"
                          : allReady
                            ? "Armed & ready"
                            : "Open circuit"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
