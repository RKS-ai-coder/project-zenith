import SectionHeader from "@/components/ui/SectionHeader";

export default function Events() {
  return (
    <section
      id="events"
      className="sc-dot-grid relative scroll-mt-20 border-t border-white/10 bg-[#040c18] py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="05"
          eyebrow="EVENTS"
          title="Workshops & sessions"
          description="Section ready for content — populate src/data/events.ts and update src/components/sections/Events.tsx."
        />

        <div className="rounded-3xl border border-dashed border-white/15 bg-[#09182c]/45 p-8 text-sm text-[#b8c2dc] sm:p-10">
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#7BC4FA] uppercase">
            SECTION SLOT · #events
          </p>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Add upcoming workshops, inductions, PCB design bootcamps, and past
            events here using{" "}
            <code className="font-mono-tech text-white">src/data/events.ts</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
