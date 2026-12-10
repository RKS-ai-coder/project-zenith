export type DomainId = "vlsi" | "analog" | "embedded" | "power";

export type ChannelNumber = 1 | 2 | 3 | 4;

export type ChipKind = "Project" | "Tool" | "Competition";

export interface DomainChip {
  label: string;
  kind: ChipKind;
  summary: string;
  targetHref: "#projects" | "#achievements";
}

export interface DomainItem {
  id: DomainId;
  channelNumber: ChannelNumber;
  index: string;
  channel: string;
  signalLabel: string;
  name: string;
  description: string;
  chips: DomainChip[];
  brief: {
    workflow: string;
    syllabus: string[];
    tools: string[];
    prerequisites: string[];
  };
}

export const CHIP_FILTER_OPTIONS: Array<{
  label: string;
  value: "All" | ChipKind;
}> = [
  { label: "All", value: "All" },
  { label: "Projects", value: "Project" },
  { label: "Tools", value: "Tool" },
  { label: "Competitions", value: "Competition" },
];

export const DOMAINS: DomainItem[] = [
  {
    id: "vlsi",
    channelNumber: 1,
    index: "01",
    channel: "CH1",
    signalLabel: "DIGITAL CLOCK",
    name: "Digital VLSI & FPGA",
    description:
      "For hardware designers writing RTL, verifying logic and putting designs on FPGA fabric.",
    chips: [
      {
        label: "DynoRoute",
        kind: "Project",
        summary:
          "Dynamic hardware routing architecture designed and verified in the Digital VLSI track.",
        targetHref: "#projects",
      },
      {
        label: "CAN 2.0B",
        kind: "Project",
        summary:
          "Controller Area Network protocol controller modeled and verified in RTL.",
        targetHref: "#projects",
      },
      {
        label: "Maze Bot",
        kind: "Project",
        summary:
          "Hardware-driven maze-solving logic and digital state-machine build.",
        targetHref: "#projects",
      },
      {
        label: "Verilog",
        kind: "Tool",
        summary:
          "RTL modeling, simulation testbenches, and FPGA synthesis workflow.",
        targetHref: "#projects",
      },
    ],
    brief: {
      workflow:
        "RTL specification -> Testbench verification -> FPGA synthesis & timing closure",
      syllabus: [
        "Combinational & sequential RTL modeling in Verilog",
        "Finite state machines, FIFOs, and serial bus controllers (CAN 2.0B)",
        "Self-checking testbenches and waveform debugging",
        "FPGA synthesis, pin constraints, and hardware bring-up",
      ],
      tools: ["Verilog HDL", "Vivado / Quartus", "Icarus Verilog", "GTKWave"],
      prerequisites: [
        "Boolean algebra & basic digital logic gates",
        "Number systems (binary, hex, two's complement)",
      ],
    },
  },
  {
    id: "analog",
    channelNumber: 2,
    index: "02",
    channel: "CH2",
    signalLabel: "ANALOG SINE",
    name: "Analog & Mixed-Signal IC",
    description:
      "For circuit designers building precision references, regulators and mixed-signal blocks.",
    chips: [
      {
        label: "Bandgap + LDO",
        kind: "Project",
        summary:
          "Precision bandgap voltage reference paired with a low-dropout regulator stage.",
        targetHref: "#projects",
      },
      {
        label: "Cadence",
        kind: "Tool",
        summary:
          "Schematic capture, SPICE transient/AC analysis, and custom IC layout flow.",
        targetHref: "#projects",
      },
      {
        label: "PCB Design",
        kind: "Tool",
        summary:
          "Multi-layer schematic-to-board layout, routing, and benchtop bring-up.",
        targetHref: "#projects",
      },
    ],
    brief: {
      workflow:
        "Topology sizing -> SPICE characterization -> Layout & board verification",
      syllabus: [
        "MOSFET small-signal modeling and current mirrors",
        "Operational amplifiers, stability, and frequency compensation",
        "Bandgap voltage references and low-dropout (LDO) regulators",
        "Custom IC layout matching and multi-layer mixed-signal PCB design",
      ],
      tools: ["Cadence Virtuoso", "Spectre / LTspice", "KiCad PCB"],
      prerequisites: [
        "Network theory (KVL, KCL, AC frequency response)",
        "Basic semiconductor diode and MOSFET characteristics",
      ],
    },
  },
  {
    id: "embedded",
    channelNumber: 3,
    index: "03",
    channel: "CH3",
    signalLabel: "PWM DRIVE",
    name: "Embedded Systems & Robotics",
    description:
      "For makers building edge devices, SoCs, motor control and autonomous robots.",
    chips: [
      {
        label: "EdgeSoC",
        kind: "Project",
        summary:
          "Custom edge-computing system-on-chip and low-level firmware integration.",
        targetHref: "#projects",
      },
      {
        label: "AMR Platform",
        kind: "Project",
        summary:
          "Autonomous mobile robot base combining sensor fusion and closed-loop motor control.",
        targetHref: "#projects",
      },
      {
        label: "eYRC",
        kind: "Competition",
        summary:
          "e-Yantra Robotics Competition challenge built around embedded control systems.",
        targetHref: "#achievements",
      },
      {
        label: "Arduino",
        kind: "Tool",
        summary:
          "Rapid microcontroller prototyping, sensor interfacing, and actuator control.",
        targetHref: "#projects",
      },
    ],
    brief: {
      workflow:
        "Sensor & MCU bring-up -> Firmware control loops -> Autonomous field testing",
      syllabus: [
        "Microcontroller peripherals: GPIO, ADC, Timers, PWM, UART/SPI/I2C",
        "EdgeSoC integration and bare-metal C/C++ firmware",
        "Closed-loop PID motor control and encoder odometry",
        "Autonomous mobile robot (AMR) navigation & competition prototyping",
      ],
      tools: ["Arduino / STM32", "C / C++", "ROS / EdgeSoC", "Logic Analyzer"],
      prerequisites: [
        "Basic C or C++ programming fundamentals",
        "Curiosity for wiring sensors, microcontrollers, and actuators",
      ],
    },
  },
  {
    id: "power",
    channelNumber: 4,
    index: "04",
    channel: "CH4",
    signalLabel: "SWITCHING RIPPLE",
    name: "Power & EV Electronics",
    description:
      "For engineers working on power converters, traction control and EV prototypes.",
    chips: [
      {
        label: "Altair PSIM",
        kind: "Tool",
        summary:
          "Power converter topology and motor-drive simulation environment.",
        targetHref: "#projects",
      },
      {
        label: "EV Traction",
        kind: "Project",
        summary:
          "Electric vehicle traction inverter and powertrain control prototype.",
        targetHref: "#projects",
      },
      {
        label: "Anveshan",
        kind: "Competition",
        summary:
          "Innovation showcase prototype developed in the Power & EV track.",
        targetHref: "#achievements",
      },
    ],
    brief: {
      workflow:
        "Converter modeling -> PSIM simulation -> Powertrain hardware validation",
      syllabus: [
        "Non-isolated DC-DC converters: Buck, Boost, and Buck-Boost topologies",
        "Three-phase inverters and SVPWM motor traction control",
        "Gate driver design, isolation, and thermal/loss estimation",
        "Battery management interfacing and EV powertrain hardware testing",
      ],
      tools: ["Altair PSIM", "MATLAB / Simulink", "KiCad Power Layout"],
      prerequisites: [
        "Basic AC/DC circuits, inductors, and capacitors",
        "Introductory understanding of switching waveforms",
      ],
    },
  },
];
