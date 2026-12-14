"use client";

import { useRef } from "react";
import { SectionEyebrow } from "@/components/ui/SectionHeader";
import {
  clubProjects,
  flagshipProjects,
  projectsSectionCopy,
} from "@/data/projects";
import ClubProjectCard from "./ClubProjectCard";
import FlagshipCard from "./FlagshipCard";
import { useProjectsMotion } from "@/hooks/useProjectsMotion";
import "./projects.css";

interface SubdivisionHeaderProps {
  pill: string;
  title: string;
  meta: string;
}

function SubdivisionHeader({ pill, title, meta }: SubdivisionHeaderProps) {
  return (
    <div
      data-reveal-item=""
      className="sc-reveal mb-6 flex flex-wrap items-center justify-between gap-4"
    >
      <div className="flex flex-wrap items-center gap-3.5">
        <span className="inline-flex items-center rounded-full border border-[#ffc93c]/35 bg-[#101c3d] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#ffc93c] uppercase">
          {pill}
        </span>
        <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#ffffff]">
          {title}
        </h3>
      </div>

      <span className="font-mono text-xs font-normal tracking-[0.03em] text-[#f4f7fa]/85">
        {meta}
      </span>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  useProjectsMotion(sectionRef);

  const { heading, lead, subdivisions } = projectsSectionCopy;

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="sc-projects-section scroll-mt-20 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <header data-reveal-item="" className="sc-reveal group/header mb-14">
          <SectionEyebrow index="03" eyebrow="PROJECTS" />

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-stretch gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
              />
              <h2
                id="projects-heading"
                className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f4f7fa] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]"
              >
                {heading}
              </h2>
            </div>

            <p className="max-w-lg text-sm leading-relaxed text-[#b8c2dc] sm:text-base">
              {lead}
            </p>
          </div>
        </header>

        {/* Subdivision 01 — Flagship Projects */}
        <div className="mb-16 sm:mb-20">
          <SubdivisionHeader
            pill={subdivisions.flagship.pill}
            title={subdivisions.flagship.title}
            meta={subdivisions.flagship.meta}
          />

          <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-2">
            {flagshipProjects.map((project, index) => (
              <FlagshipCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Subdivision 02 — Club Projects */}
        <div>
          <SubdivisionHeader
            pill={subdivisions.club.pill}
            title={subdivisions.club.title}
            meta={subdivisions.club.meta}
          />

          <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
            {clubProjects.map((project, index) => (
              <ClubProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
