export default function PcbSectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-center overflow-hidden select-none"
    >
      <div className="flex w-full items-center">
        <div className="h-px flex-1 bg-[#8fb8ff]/[0.14]" />
        <svg
          width="156"
          height="22"
          viewBox="0 0 156 22"
          fill="none"
          className="shrink-0"
        >
          {/* Left trace -> 45° chamfer down -> hollow terminal via */}
          <path
            d="M0 11 H24 L30 17 H58"
            stroke="rgba(143, 184, 255, 0.18)"
            strokeWidth="1"
          />
          <circle
            cx="62"
            cy="17"
            r="3.5"
            fill="#080c17"
            stroke="rgba(143, 184, 255, 0.32)"
            strokeWidth="1.25"
          />

          {/* Center micro bridge & ENIG gold fiducial pad */}
          <path
            d="M65.5 17 H74.5 M81.5 17 H90.5"
            stroke="rgba(143, 184, 255, 0.14)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle
            cx="78"
            cy="17"
            r="2.25"
            fill="#080c17"
            stroke="rgba(255, 201, 60, 0.45)"
            strokeWidth="1.25"
          />

          {/* Symmetrical right hollow via -> 45° chamfer up -> right trace */}
          <circle
            cx="94"
            cy="17"
            r="3.5"
            fill="#080c17"
            stroke="rgba(143, 184, 255, 0.32)"
            strokeWidth="1.25"
          />
          <path
            d="M97.5 17 H126 L132 11 H156"
            stroke="rgba(143, 184, 255, 0.18)"
            strokeWidth="1"
          />
        </svg>
        <div className="h-px flex-1 bg-[#8fb8ff]/[0.14]" />
      </div>
    </div>
  );
}
