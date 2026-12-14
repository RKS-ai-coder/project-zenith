import SectionHeader from "@/components/ui/SectionHeader";

export default function Events() {
  return (
    <section
      id="events"
      className="relative scroll-mt-20 bg-transparent py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="05"
          eyebrow="EVENTS"
          title="Workshops & sessions"
          description="Section ready for content — populate src/data/events.ts and update src/components/sections/events/Events.tsx."
        />

        <div className="pad rounded-[24px] border border-[#4a73ff]/35 bg-[#0e1936]/95 p-8 text-sm text-[#d4e1f7] shadow-[inset_0_1px_0_rgba(143,184,255,0.14),0_20px_42px_-20px_rgba(0,0,0,0.8)] sm:p-10" style={{ "--c": "#4a73ff" } as React.CSSProperties}>
          <span className="font-mono-tech inline-flex items-center rounded-full border border-[#4a73ff]/40 bg-[#4a73ff]/15 px-3 py-1 text-[11px] tracking-[0.14em] text-[#8fb8ff] uppercase">
            SECTION SLOT · #events
          </span>
          <p className="mt-3 max-w-2xl leading-relaxed">
            Add upcoming workshops, inductions, PCB design bootcamps, and past
            events here using{" "}
            <code className="font-mono-tech text-white">src/data/events.ts</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
