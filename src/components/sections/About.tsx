import SectionHeader from "@/components/ui/SectionHeader";

export default function About() {
  return (
    <section
      id="about"
      className="sc-dot-grid relative scroll-mt-20 border-t border-white/10 bg-[#040c18] py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="01"
          eyebrow="ABOUT"
          title="Who we are"
          description="Section ready for content — edit src/components/sections/About.tsx to build the About section."
        />

        <div className="rounded-3xl border border-dashed border-white/15 bg-[#09182c]/45 p-8 text-sm text-[#b8c2dc] sm:p-10">
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#7BC4FA] uppercase">
            SECTION SLOT · #about
          </p>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Replace this placeholder block with the Short Circuit club overview,
            mission, lab culture, and hardware milestones.
          </p>
        </div>
      </div>
    </section>
  );
}
