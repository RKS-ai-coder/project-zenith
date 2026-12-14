import type { ClubGlyphId, FlagshipWatermark } from "@/data/projects";

export function FlagshipWatermarkSvg({ type }: { type: FlagshipWatermark }) {
  if (type === "chip") {
    return (
      <svg
        viewBox="0 0 210 180"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="48"
          y="34"
          width="114"
          height="114"
          rx="12"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect
          x="78"
          y="64"
          width="54"
          height="54"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle cx="64" cy="50" r="4.5" stroke="currentColor" strokeWidth="1.75" />
        {[69, 93, 117, 141].map((pos) => (
          <g key={`v-${pos}`}>
            <path
              d={`M${pos} 34 V10 M${pos} 148 V172`}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ))}
        {[55, 79, 103, 127].map((pos) => (
          <g key={`h-${pos}`}>
            <path
              d={`M48 ${pos} H24 M162 ${pos} H186`}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 180"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="120" cy="92" r="18" stroke="currentColor" strokeWidth="2" />
      <path
        d="M120 14 V50 M120 134 V174"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 42 H82 L100 66 H142 L162 42 H206"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 92 H78 M164 92 H200"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 146 H82 L100 120 H142 L162 146 H206"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="42" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="36" cy="146" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="206" cy="92" r="5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ClubGlyphSvg({ type }: { type: ClubGlyphId }) {
  switch (type) {
    case "vad":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <rect x="16" y="16" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24" y="24" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="20.5" cy="20.5" r="1.5" fill="currentColor" />
          {[22, 28.5, 35.5, 42].map((pos) => (
            <g key={`c-${pos}`}>
              <path d={`M${pos} 16 V9 M${pos} 48 V55`} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d={`M16 ${pos} H9 M48 ${pos} H55`} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      );
    case "amr":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="5.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M32 10 V21 M32 43 V54" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M12 18 H22 L27 24 H37 L42 18 H52"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 32 H21 M43 32 H54"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M12 46 H22 L27 40 H37 L42 46 H52"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="18" r="2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="54" cy="18" r="2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="10" cy="46" r="2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="54" cy="46" r="2" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case "cnn":
    case "can":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          {[14, 27, 40].map((y) =>
            [14, 27, 40].map((x) => (
              <rect
                key={`n-${x}-${y}`}
                x={x}
                y={y}
                width="9"
                height="9"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            )),
          )}
          {[18.5, 31.5, 44.5].map((pos) => (
            <g key={`l-${pos}`}>
              <path
                d={`M9 ${pos} H14 M23 ${pos} H27 M36 ${pos} H40 M49 ${pos} H55`}
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path
                d={`M${pos} 9 V14 M${pos} 23 V27 M${pos} 36 V40 M${pos} 49 V55`}
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </g>
          ))}
        </svg>
      );
    case "maze":
    case "ldo":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none" aria-hidden="true">
          <path
            d="M10 17 H15 V11 H23 V17 H31 V11 H39 V17 H47 V11 H54"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M10 32 C15 23 21 23 26 32 C31 41 37 41 42 32 C47 23 51 25 54 32"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M10 49 H22 L26 43 L31 54 L36 44 L40 49 H54"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

function WaveformTile({ type }: { type: ClubGlyphId }) {
  switch (type) {
    case "vad":
      return (
        <svg viewBox="0 0 100 22" className="h-[22px] w-1/2 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M0 11 H30 L34 8 L38 14 L42 5 L46 17 L50 4 L54 18 L58 7 L62 14 L66 10 L70 11 H100"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "amr":
      return (
        <svg viewBox="0 0 100 22" className="h-[22px] w-1/2 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M0 16 H10 V6 H24 V16 H36 V6 H52 V16 H64 V6 H80 V16 H92 V6 H100"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cnn":
      return (
        <svg viewBox="0 0 100 22" className="h-[22px] w-1/2 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M0 16 H32 V6 H37 V16 H42 V6 H47 V16 H52 V6 H57 V16 H62 V6 H67 V16 H72 V6 H77 V16 H100"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "maze":
      return (
        <svg viewBox="0 0 100 22" className="h-[22px] w-1/2 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M0 17 H14 V13 H28 V9 H42 V6 H58 V10 H72 V14 H86 V17 H100"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "can":
      return (
        <svg viewBox="0 0 100 22" className="h-[22px] w-1/2 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M0 11 H12 L15 6 H28 L31 16 H42 L45 6 H56 L59 11 H70 L73 16 H84 L87 11 H100"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ldo":
      return (
        <svg viewBox="0 0 100 22" className="h-[22px] w-1/2 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M0 17 C8 17 14 7 24 7 H76 C84 7 90 17 100 17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function TelemetryWaveform({ type }: { type: ClubGlyphId }) {
  return (
    <div className="sc-wave-mask relative h-[22px] w-[96px] shrink-0 overflow-hidden text-[#2f5bff]">
      <div className="sc-wave-track">
        <WaveformTile type={type} />
        <WaveformTile type={type} />
      </div>
    </div>
  );
}
