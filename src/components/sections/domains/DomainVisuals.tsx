import type { DomainId } from "@/data/domains";

interface GlyphProps {
  id: DomainId;
  className?: string;
}

/**
 * Custom circuit glyph rendered inside the central hub and domain detail panels.
 */
export function DomainGlyph({ id, className = "" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {id === "vlsi" && (
        <>
          <rect x="70" y="70" width="160" height="160" rx="8" />
          <path d="M95 70V40M125 70V40M155 70V40M185 70V40M205 70V40M95 230v30M125 230v30M155 230v30M185 230v30M205 230v30M70 95H40M70 125H40M70 155H40M70 185H40M70 205H40M230 95h30M230 125h30M230 155h30M230 185h30M230 205h30" />
          <rect x="112" y="112" width="76" height="76" />
          <circle cx="95" cy="95" r="7" />
        </>
      )}

      {id === "analog" && (
        <path d="M30 80H70V45H110V80H150V45H190V80H230V45H270M30 160C60 110 90 110 120 160S180 210 210 160S250 120 270 140M30 245H100L125 215L150 275L175 225L200 245H270" />
      )}

      {id === "embedded" && (
        <path d="M40 40h50v50H40zM125 40h50v50h-50zM210 40h50v50h-50zM40 125h50v50H40zM125 125h50v50h-50zM210 125h50v50h-50zM40 210h50v50H40zM125 210h50v50h-50zM210 210h50v50h-50zM90 65h35M175 65h35M90 235h35M175 235h35M65 90v35M235 90v35M65 175v35M235 175v35M150 90v35M150 175v35" />
      )}

      {id === "power" && (
        <>
          <path d="M30 60H90L130 100H200L240 60H270M30 150H75L115 190H190L230 150H270M30 240H90L125 220H200L235 240H270M150 25V75M150 225v50" />
          <circle cx="150" cy="145" r="26" />
          <circle cx="30" cy="60" r="8" />
          <circle cx="270" cy="150" r="8" />
          <circle cx="30" cy="240" r="8" />
        </>
      )}
    </svg>
  );
}

/** Generates a 1200px wide repeating waveform path with a 200px period for seamless scrolling. */
function buildWavePath(id: DomainId): string {
  const segments: string[] = [];

  if (id === "vlsi") {
    segments.push("M0 150");
    for (let x = 0; x < 1200; x += 100) {
      segments.push(`L${x} 150 L${x} 50 L${x + 50} 50 L${x + 50} 150 L${x + 100} 150`);
    }
    return segments.join(" ");
  }

  if (id === "analog") {
    segments.push("M0 100");
    for (let x = 0; x <= 1200; x += 5) {
      const y = 100 - Math.sin((x / 200) * Math.PI * 2) * 62;
      segments.push(`L${x} ${y.toFixed(1)}`);
    }
    return segments.join(" ");
  }

  if (id === "embedded") {
    segments.push("M0 150");
    for (let x = 0; x < 1200; x += 200) {
      segments.push(
        `L${x} 150 L${x} 50 L${x + 40} 50 L${x + 40} 150 L${x + 70} 150 L${x + 70} 50 L${x + 130} 50 L${x + 130} 150 L${x + 200} 150`
      );
    }
    return segments.join(" ");
  }

  // power: three-phase / switching ripple power waveform
  segments.push("M0 155");
  for (let x = 0; x <= 1200; x += 4) {
    const base = Math.abs(Math.sin((x / 200) * Math.PI * 2)) * 98;
    const ripple = Math.sin((x / 25) * Math.PI * 2) * 10;
    const y = 155 - base - ripple;
    segments.push(`L${x} ${y.toFixed(1)}`);
  }
  return segments.join(" ");
}

const WAVE_PATHS: Record<DomainId, string> = {
  vlsi: buildWavePath("vlsi"),
  analog: buildWavePath("analog"),
  embedded: buildWavePath("embedded"),
  power: buildWavePath("power"),
};

export function DomainWaveform({
  activeId,
  paused = false,
  className = "",
}: {
  activeId: DomainId;
  paused?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 800 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      {(Object.keys(WAVE_PATHS) as DomainId[]).map((id) => {
        const isActive = id === activeId;
        return (
          <g
            key={id}
            className={`transition-opacity duration-300 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <path
              d={WAVE_PATHS[id]}
              fill="none"
              stroke="#ffc93c"
              strokeWidth={3}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              style={paused ? { animationPlayState: "paused" } : undefined}
              className={isActive ? "sc-wave-animate" : ""}
            />
          </g>
        );
      })}
    </svg>
  );
}
