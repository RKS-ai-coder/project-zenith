import SectionHeader from "@/components/ui/SectionHeader";

export default function Contact() {
  return (
    <section
      id="contact"
      className="sc-dot-grid relative scroll-mt-20 border-t border-white/10 bg-[#040c18] py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="07"
          eyebrow="CONTACT"
          title="Get in touch"
          description="Section ready for content — edit src/components/sections/Contact.tsx to add contact links and inquiry details."
        />

        <div className="rounded-3xl border border-dashed border-white/15 bg-[#09182c]/45 p-8 text-sm text-[#b8c2dc] sm:p-10">
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#7BC4FA] uppercase">
            SECTION SLOT · #contact
          </p>
          <p className="mt-2 max-w-2xl leading-relaxed">
            Add club email, lab location at NIT Rourkela, social links, or an
            intake form here.
          </p>
        </div>
      </div>
    </section>
  );
}
