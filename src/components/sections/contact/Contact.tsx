import SectionHeader from "@/components/ui/SectionHeader";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-transparent py-20 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionHeader
          index="08"
          eyebrow="CONTACT"
          title="Get in touch"
          description="Section ready for content — edit src/components/sections/contact/Contact.tsx to add contact links and inquiry details."
        />

        <div className="pad rounded-[24px] border border-[#ff9f1c]/35 bg-[#0e1936]/95 p-8 text-sm text-[#d4e1f7] shadow-[inset_0_1px_0_rgba(255,159,28,0.14),0_20px_42px_-20px_rgba(0,0,0,0.8)] sm:p-10" style={{ "--c": "#ff9f1c" } as React.CSSProperties}>
          <span className="font-mono-tech inline-flex items-center rounded-full border border-[#ff9f1c]/35 bg-[#ff9f1c]/12 px-3 py-1 text-[11px] tracking-[0.14em] text-[#ffc93c] uppercase">
            SECTION SLOT · #contact
          </span>
          <p className="mt-3 max-w-2xl leading-relaxed">
            Add club email, lab location at NIT Rourkela, social links, or an
            intake form here.
          </p>
        </div>
      </div>
    </section>
  );
}
