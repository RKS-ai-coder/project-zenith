export type AchievementTheme = "cobalt" | "gold" | "mist";

export type AchievementWatermark =
  | "rover"
  | "chip"
  | "rtl"
  | "scope"
  | "wafer"
  | "lab";

export interface AchievementItem {
  id: string;
  code: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  theme: AchievementTheme;
  watermark: AchievementWatermark;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "national-robotics-challenge",
    code: "AWD-01",
    year: "2025",
    title: "National Robotics Challenge",
    subtitle: "e-Yantra · 1st Podium Finish",
    description:
      "Podium finish for an autonomous navigation and hardware-accelerated sensor fusion system built from the ground up.",
    theme: "cobalt",
    watermark: "rover",
  },
  {
    id: "best-hardware-build",
    code: "AWD-02",
    year: "2025",
    title: "Best Hardware Build",
    subtitle: "National Hardware Hackathon · Winner",
    description:
      "Recognised for a compact, fault-tolerant custom PCB and embedded controller deployed under live competition constraints.",
    theme: "gold",
    watermark: "chip",
  },
  {
    id: "open-source-silicon-milestone",
    code: "AWD-03",
    year: "2024",
    title: "Open-Source Silicon Milestone",
    subtitle: "RISC-V & RTL Commons · Featured Release",
    description:
      "Released reusable synthesizable Verilog IP cores, testbenches, and verification suites for student hardware builders.",
    theme: "mist",
    watermark: "rtl",
  },
  {
    id: "anveshan-design-showcase",
    code: "AWD-04",
    year: "2024",
    title: "Anveshan Design Showcase",
    subtitle: "East Zone Tech Convention · Best Prototype",
    description:
      "Awarded top honours in engineering prototyping for a low-latency edge diagnostic and mixed-signal acquisition board.",
    theme: "cobalt",
    watermark: "scope",
  },
  {
    id: "vlsi-tapeout-challenge",
    code: "AWD-05",
    year: "2023",
    title: "IEEE VLSI Design Challenge",
    subtitle: "RTL-to-GDSII Track · National Finalist",
    description:
      "Completed full physical design closure, DRC/LVS signoff, and power-aware timing optimization on open PDK cells.",
    theme: "gold",
    watermark: "wafer",
  },
  {
    id: "hardware-mentorship-impact",
    code: "AWD-06",
    year: "2023",
    title: "Technical Community Impact",
    subtitle: "SAC NIT Rourkela · 300+ Builders Mentored",
    description:
      "Mentored hundreds of students across hands-on PCB bootcamps, FPGA build nights, and semiconductor design sprints.",
    theme: "mist",
    watermark: "lab",
  },
];
