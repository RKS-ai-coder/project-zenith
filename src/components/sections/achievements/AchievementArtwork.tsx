import type { AchievementWatermark } from "@/data/achievements";

export function AchievementWatermarkSvg({
  type,
  className = "",
}: {
  type: AchievementWatermark;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {type === "rover" && (
        <>
          <rect x="38" y="34" width="104" height="46" rx="10" />
          <circle cx="62" cy="92" r="14" />
          <circle cx="118" cy="92" r="14" />
          <circle cx="62" cy="92" r="5" />
          <circle cx="118" cy="92" r="5" />
          <path d="M90 34V18M74 18h32M56 54h26M104 54h20" />
        </>
      )}

      {type === "chip" && (
        <>
          <rect x="52" y="24" width="76" height="72" rx="8" />
          <rect x="70" y="42" width="40" height="36" rx="4" />
          <path d="M68 24V10M90 24V10M112 24V10M68 96v14M90 96v14M112 96v14M52 44H36M52 60H36M52 76H36M128 44h16M128 60h16M128 76h16" />
        </>
      )}

      {type === "rtl" && (
        <>
          <path d="M24 38h42c16 0 24 10 24 22s-8 22-24 22H24V38z" />
          <path d="M90 60h26M116 40l36 20-36 20V40zM152 60h16M10 48h14M10 72h14" />
        </>
      )}

      {type === "scope" && (
        <>
          <rect x="26" y="22" width="128" height="76" rx="10" />
          <path d="M38 66h18l10-22 14 38 12-28 10 12h40" />
          <circle cx="136" cy="36" r="4" />
        </>
      )}

      {type === "wafer" && (
        <>
          <circle cx="90" cy="60" r="46" />
          <circle cx="90" cy="60" r="30" strokeDasharray="5 5" />
          <path d="M54 44h72M54 60h72M54 76h72M74 24v72M90 20v80M106 24v72" />
        </>
      )}

      {type === "lab" && (
        <>
          <rect x="28" y="28" width="124" height="64" rx="8" />
          <path d="M46 52l14 10-14 10M70 72h26M116 46v28M104 60h24" />
          <circle cx="126" cy="42" r="4" />
        </>
      )}
    </svg>
  );
}
