export type AboutStat = {
  value: string;
  label: string;
  color: string;
};

export type AboutContent = {
  label: string;
  heading: string;
  body: string;
  photo: string | null;
  photoAlt: string;
};

export const aboutContent: AboutContent = {
  label: "01 / ABOUT US",
  heading: "Where Ideas Meet Silicon Innovation",
  body: "Short Circuit is the VLSI and Hardware Design Club of NIT Rourkela, established on 14th March 2022 under the Student Activity Centre (SAC). The club focuses on digital VLSI, analog IC design, embedded systems, and semiconductor technology. Members collaborate on hands-on projects involving FPGA, Verilog, robotics, and hardware prototyping while developing practical engineering skills. Through workshops, technical events, and collaborative projects, the club provides students with opportunities to explore and innovate in hardware design.",
  photo: null,
  photoAlt: "Short-Circuit club members at work",
};

export const aboutStats: AboutStat[] = [
  { value: "64", label: "Active members", color: "var(--color-sky)" },
  { value: "8", label: "Projects built", color: "var(--color-yellow)" },
  { value: "9", label: "Achievements ", color: "var(--color-amber)" },
];