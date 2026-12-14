import SectionHeader from "@/components/ui/SectionHeader";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative scroll-mt-20 bg-transparent py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="04"
          eyebrow="ACHIEVEMENTS"
          title="Milestones & awards"
          description="Section ready for content — populate src/data/achievements.ts and update src/components/sections/achievements/Achievements.tsx."
        />

        <div className="pad rounded-[24px] border border-[#ffc93c]/30 bg-[#0e1936]/95 p-8 text-sm text-[#d4e1f7] shadow-[inset_0_1px_0_rgba(255,201,60,0.14),0_20px_42px_-20px_rgba(0,0,0,0.8)] sm:p-10" style={{ "--c": "#ffc93c" } as React.CSSProperties}>
          <span className="font-mono-tech inline-flex items-center rounded-full border border-[#ffc93c]/35 bg-[#ffc93c]/12 px-3 py-1 text-[11px] tracking-[0.14em] text-[#ffc93c] uppercase">
            SECTION SLOT · #achievements
          </span>
          <p className="mt-3 max-w-2xl leading-relaxed">
            Add competition wins (eYRC, Anveshan, hackathons) and research
            recognitions here using{" "}
            <code className="font-mono-tech text-white">
              src/data/achievements.ts
            </code>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
