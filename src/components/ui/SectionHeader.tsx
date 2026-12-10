interface SectionHeaderProps {
  /** Two-digit section number, e.g. "02" */
  index: string;
  /** Short uppercase label, e.g. "DOMAINS" */
  eyebrow: string;
  /** Primary section heading */
  title: string;
  /** Optional short subtitle displayed opposite the heading on desktop */
  description?: string;
  /** Visual surface contrast mode */
  variant?: "dark" | "blueprint";
}

/**
 * Shared section header used across all landing page sections to keep
 * typography, spacing, and eyebrow hierarchy consistent across contributors.
 */
export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  variant = "dark",
}: SectionHeaderProps) {
  const isBlueprint = variant === "blueprint";

  return (
    <div className="mb-10 sm:mb-12">
      <div
        className={`flex items-center gap-4 font-mono-tech text-xs tracking-[0.16em] uppercase sm:text-[13px] ${
          isBlueprint ? "text-white" : "text-[#7BC4FA]"
        }`}
      >
        <span>
          {index} / {eyebrow}
        </span>
        <span
          aria-hidden="true"
          className={`h-0.5 flex-1 rounded-full ${
            isBlueprint
              ? "bg-gradient-to-r from-white via-white/30 to-transparent"
              : "bg-gradient-to-r from-[#7BC4FA]/70 via-[#7BC4FA]/15 to-transparent"
          }`}
        />
      </div>

      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.08]">
          {title}
        </h2>

        {description && (
          <p
            className={`max-w-md text-sm leading-relaxed sm:text-base ${
              isBlueprint ? "text-white/85" : "text-[#b8c2dc]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
