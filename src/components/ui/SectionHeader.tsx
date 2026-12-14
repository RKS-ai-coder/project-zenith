interface SectionEyebrowProps {
  /** Two-digit section number, e.g. "02" */
  index: string;
  /** Short uppercase label, e.g. "DOMAINS" */
  eyebrow: string;
}

interface SectionHeaderProps extends SectionEyebrowProps {
  /** Optional heading element id for aria-labelledby */
  headingId?: string;
  /** Primary section heading */
  title: string;
  /** Optional short subtitle displayed opposite the heading on desktop */
  description?: string;
}

/**
 * Single unified hardware die-index eyebrow used across every landing page section.
 */
export function SectionEyebrow({ index, eyebrow }: SectionEyebrowProps) {
  return (
    <div className="group/header flex cursor-default items-center gap-4 py-1.5 -my-1.5">
      <div className="flex shrink-0 items-center gap-3">
        {/* Chamfered Pin-1 silicon die index tag */}
        <span
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 0 100%)",
          }}
          className="inline-flex items-center justify-center bg-[#ffc93c] px-2.5 py-1 font-mono text-xs font-bold tracking-[0.1em] text-[#080c17] transition-all duration-300 group-hover/header:bg-[#ffe07d] group-hover/header:shadow-[0_0_14px_rgba(255,201,60,0.45)] sm:px-3 sm:py-1 sm:text-sm"
        >
          {index}
        </span>

        <span className="font-display text-sm font-bold tracking-[0.22em] text-[#8fb8ff] uppercase transition-colors duration-300 group-hover/header:text-white sm:text-base md:text-lg">
          {eyebrow}
        </span>
      </div>

      <div aria-hidden="true" className="flex flex-1 items-center">
        {/* Horizontal trace with container-scoped signal packet */}
        <div className="@container relative flex h-4 flex-1 items-center overflow-x-clip">
          <div className="h-px w-full bg-gradient-to-r from-[#8fb8ff]/50 via-[#4a73ff]/30 to-[#8fb8ff]/20 transition-colors duration-300 group-hover/header:from-[#ffc93c]/60 group-hover/header:via-[#4a73ff]/45" />
          <div className="sc-header-packet pointer-events-none absolute left-0 top-1/2 flex -translate-y-1/2 items-center">
            <span className="h-[2px] w-20 bg-gradient-to-r from-transparent via-[#4a73ff] to-[#ffc93c]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffc93c] shadow-[0_0_8px_#ffc93c]" />
          </div>
        </div>

        {/* 45° chamfered jog & terminal hollow via illuminated on signal arrival */}
        <svg
          width="52"
          height="20"
          viewBox="0 0 52 20"
          fill="none"
          className="shrink-0"
        >
          <path
            d="M0 10 H18 L24 16 H39"
            stroke="rgba(143, 184, 255, 0.32)"
            strokeWidth="1.1"
          />
          <path
            d="M0 10 H18 L24 16 H39"
            stroke="#ffc93c"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="42"
            strokeDashoffset="42"
            className="opacity-0 transition-all duration-0 group-hover/header:opacity-100 group-hover/header:[stroke-dashoffset:0] group-hover/header:delay-[560ms] group-hover/header:duration-200"
          />
          <circle
            cx="43"
            cy="16"
            r="6.2"
            fill="none"
            stroke="#ffc93c"
            strokeWidth="1"
            className="opacity-0 transition-opacity duration-150 group-hover/header:opacity-35 group-hover/header:delay-[720ms]"
          />
          <circle
            cx="43"
            cy="16"
            r="3.5"
            fill="#080c17"
            stroke="#ffc93c"
            strokeOpacity="0.75"
            strokeWidth="1.35"
            className="transition-all duration-150 group-hover/header:fill-[#ffc93c]/35 group-hover/header:stroke-opacity-100 group-hover/header:delay-[720ms]"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * Shared section header used across all landing page sections to keep
 * typography, spacing, and die-index hierarchy consistent across contributors.
 */
export default function SectionHeader({
  index,
  eyebrow,
  headingId,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="group/header mb-12 sm:mb-14">
      <SectionEyebrow index={index} eyebrow={eyebrow} />

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-stretch gap-4 sm:gap-5">
          <span
            aria-hidden="true"
            className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
          />
          <h2
            id={headingId}
            className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f4f7fa] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]"
          >
            {title}
          </h2>
        </div>

        {description && (
          <p className="max-w-lg text-sm leading-relaxed text-[#b8c2dc] sm:text-base">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
