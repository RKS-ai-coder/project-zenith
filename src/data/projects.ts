export type FlagshipTheme = "yellow" | "ink";

export type FlagshipWatermark = "chip" | "pcb";

export type ClubGlyphId = "vad" | "amr" | "cnn" | "maze" | "can" | "ldo";

export interface FlagshipProject {
  id: string;
  pill: string;
  domain: string;
  title: string;
  description: string;
  theme: FlagshipTheme;
  watermark: FlagshipWatermark;
}

export interface ClubProject {
  id: string;
  pill: string;
  domain: string;
  title: string;
  description: string;
  telemetry: string;
  glyph: ClubGlyphId;
}

export const projectsSectionCopy = {
  eyebrow: "03 / PROJECTS",
  heading: "Club Projects",
  lead: "Our ongoing hardware, FPGA, and integrated circuit developments organized into our two Flagship Projects and six Club Projects across Digital, Analog, and Embedded domains.",
  subdivisions: {
    flagship: {
      pill: "SUBDIVISION 01",
      title: "Flagship Projects",
      meta: "2 Flagship Architectures",
    },
    club: {
      pill: "SUBDIVISION 02",
      title: "Club Projects",
      meta: "6 Hardware & VLSI Projects",
    },
  },
} as const;

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "dynoroute",
    pill: "FLAGSHIP 01",
    domain: "Digital VLSI & FPGA Architecture",
    title: "DynoRoute (FPGA-Based)",
    description:
      "Hardware-accelerated dynamic routing and adaptive path-computation architecture implemented in synthesizable RTL on FPGA fabric for high-throughput, deterministic switching.",
    theme: "yellow",
    watermark: "chip",
  },
  {
    id: "edgesoc",
    pill: "FLAGSHIP 02",
    domain: "Custom System-on-Chip & Robotics",
    title: "EdgeSoC (Bot SoC)",
    description:
      "Custom System-on-Chip architecture engineered for autonomous robotics, integrating soft-core processing, real-time sensor/actuator bus peripherals, and edge control accelerators on a single die.",
    theme: "ink",
    watermark: "pcb",
  },
];

export const clubProjects: ClubProject[] = [
  {
    id: "voice-activator",
    pill: "PROJECT 01",
    domain: "Edge AI & Digital Hardware",
    title: "Low Latency and Efficient Voice Activator for Edge",
    description:
      "Ultra-low-power hardware voice activity detector and wake-word trigger designed for always-on edge devices with sub-millisecond response latency.",
    telemetry: "VAD · <1ms",
    glyph: "vad",
  },
  {
    id: "amr-platform",
    pill: "PROJECT 02",
    domain: "Embedded Systems & Robotics",
    title:
      "Modular Autonomous Mobile Robot (AMR) Platform for Smart Warehouse Automation",
    description:
      "Reconfigurable autonomous mobile robot platform featuring custom motor-control electronics, multi-sensor fusion, and real-time warehouse navigation.",
    telemetry: "PWM · 20kHz",
    glyph: "amr",
  },
  {
    id: "pynq-cnn",
    pill: "PROJECT 03",
    domain: "FPGA & Hardware Acceleration",
    title: "PYNQ-based CNN Accelerator with AXI DMA",
    description:
      "Convolutional Neural Network hardware accelerator deployed on Xilinx PYNQ Zynq SoC using high-speed AXI Direct Memory Access (DMA) data streaming.",
    telemetry: "AXI · DMA",
    glyph: "cnn",
  },
  {
    id: "maze-bot",
    pill: "PROJECT 04",
    domain: "Digital Logic & Autonomous Control",
    title: "FPGA-based Maze Solving Bot",
    description:
      "Autonomous maze-solving robot driven directly by an FPGA finite-state pathfinding core, low-latency range sensing, and hardware PWM motor drivers.",
    telemetry: "FSM · NAV",
    glyph: "maze",
  },
  {
    id: "can-controller",
    pill: "PROJECT 05",
    domain: "RTL IP Design & Automotive Bus",
    title: "CAN 2.0B Controller IP Core with ECU Demo",
    description:
      "Synthesizable Verilog CAN 2.0B controller IP core supporting extended frame arbitration, hardware CRC verification, and live multi-node ECU communication.",
    telemetry: "CAN · 2.0B",
    glyph: "can",
  },
  {
    id: "bandgap-ldo",
    pill: "PROJECT 06",
    domain: "Analog & Mixed-Signal IC",
    title: "Bandgap Reference + LDO Regulator (Power Management Chain)",
    description:
      "Precision CMOS power-management circuit pairing a temperature-compensated Bandgap Voltage Reference with a low-noise, high-PSRR LDO voltage regulator.",
    telemetry: "LDO · 1.20V",
    glyph: "ldo",
  },
];
