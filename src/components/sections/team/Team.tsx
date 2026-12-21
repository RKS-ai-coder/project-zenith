"use client";

import { useCallback, useRef, useState } from "react";
import { SectionEyebrow } from "@/components/ui/SectionHeader";
import {
  EXECUTIVE_BODY,
  FACULTY_ADVISOR,
  type ExecutiveMember,
} from "@/data/team";
import ExecutiveBodyCard from "./ExecutiveBodyCard";
import ExecutiveDrawer from "./ExecutiveDrawer";
import FacultyAdvisorCard from "./FacultyAdvisorCard";
import MembersDirectory from "./MembersDirectory";

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<ExecutiveMember | null>(
    null,
  );
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenMember = useCallback(
    (member: ExecutiveMember, triggerEl: HTMLElement) => {
      lastTriggerRef.current = triggerEl;
      setSelectedMember(member);
    },
    [],
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedMember(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === "function") {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative scroll-mt-20 bg-transparent py-20 text-[#f5f7fc] sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Unified Site Section Header + Fraunces Motto */}
        <div className="group/header mb-12 sm:mb-14">
          <SectionEyebrow index="06" eyebrow="TEAM" />

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-stretch gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
              />
              <h2
                id="team-heading"
                className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f5f7fc] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]"
              >
                The minds behind{" "}
                <span className="text-[#ffc93c]">the silicon.</span>
              </h2>
            </div>

            <p className="max-w-md font-serif text-lg italic leading-relaxed text-[#dbe4ff] sm:text-xl">
              “Amplify ideas, filter limitations, transmit innovation.”
            </p>
          </div>
        </div>

        {/* Subsection 01 — Executive Body */}
        <div id="executive-body" className="scroll-mt-24">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#8fb8ff]/14 pb-4">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center justify-center rounded-full bg-[#ffc93c] px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-[#070b16]">
                01
              </span>
              <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#f5f7fc] sm:text-3xl">
                Executive Body
              </h3>
            </div>
          </div>

          <FacultyAdvisorCard advisor={FACULTY_ADVISOR} />

          <div className="grid grid-cols-1 gap-5 min-[681px]:grid-cols-2 min-[1021px]:grid-cols-4">
            {EXECUTIVE_BODY.map((member) => (
              <ExecutiveBodyCard
                key={member.id}
                member={member}
                onOpen={handleOpenMember}
              />
            ))}
          </div>
        </div>

        {/* Subsection 02 — Current Members Directory */}
        <MembersDirectory />
      </div>

      {/* Quick-View Slide-Over Drawer */}
      <ExecutiveDrawer member={selectedMember} onClose={handleCloseDrawer} />
    </section>
  );
}
