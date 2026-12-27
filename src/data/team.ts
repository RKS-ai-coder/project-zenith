export type BranchCode = "EC" | "EE" | "EI";
export type YearKey = "4th" | "3rd" | "2nd";

export interface FacultyAdvisor {
  name: string;
  initials: string;
  eyebrow: string;
  badge: string;
  subtitle: string;
  copy: string;
  chips: readonly string[];
  department: string;
  institute: string;
  email: string;
  photo: string;
}

export interface ExecutiveMember {
  id: string;
  name: string;
  fullName: string;
  initials: string;
  branch: BranchCode;
  meta: string;
  tag: string;
  email?: string;
  quote: string;
  photo: string;
  linkedin: string;
  instagram: string;
}

export interface DirectoryYearGroup {
  key: YearKey;
  subsection: string;
  heading: string;
  branches: Record<BranchCode, readonly string[]>;
}

export interface RosterMember {
  id: string;
  index: number;
  indexLabel: string;
  name: string;
  initials: string;
  yearKey: YearKey;
  yearShort: string;
  branch: BranchCode;
  department: string;
  photo: string;
  linkedin: string;
  subtitle: string;
  ebMember?: ExecutiveMember;
}

export interface CohortGroup {
  key: YearKey;
  spineLabel: string;
  heading: string;
  members: readonly RosterMember[];
}

export const CLUB_EMAIL = "shortcircuit978@gmail.com";

export const FACULTY_ADVISOR: FacultyAdvisor = {
  name: "Dr. Atin Mukherjee",
  initials: "AM",
  eyebrow: "FACULTY ADVISOR · SHORT CIRCUIT",
  badge: "SAC NIT ROURKELA",
  subtitle:
    "Department of Electronics & Communication Engineering (ECE), NIT Rourkela",
  copy: "Guiding Short Circuit’s technical roadmap, research initiatives, and hands-on hardware culture under the Student Activity Centre (SAC) at NIT Rourkela. Mentors student teams across Digital VLSI architectures, Analog & Mixed-Signal IC design, FPGA prototyping, and national robotics & semiconductor competitions.",
  chips: [
    "DIGITAL VLSI & RTL",
    "ANALOG & MIXED-SIGNAL IC",
    "FPGA & EMBEDDED ROBOTICS",
  ],
  department: "Electronics & Communication Engg.",
  institute: "NIT Rourkela, Odisha - 769008",
  email: CLUB_EMAIL,
  photo: "",
};

export const EXECUTIVE_BODY: readonly ExecutiveMember[] = [
  {
    id: "sanjog-rath",
    name: "Sanjog Rath",
    fullName: "Sanjog Kumar Rath",
    initials: "SR",
    branch: "EI",
    meta: "Electronics & Inst. (EI)",
    tag: "PRESIDENT",
    email: "rathsanjogkumar@gmail.com",
    quote:
      "Most likely to synthesize a full SoC before his morning coffee finishes brewing.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/sanjog-kumar-rath",
    instagram: "https://www.instagram.com/sanjog.rath",
  },
  {
    id: "rishiraj-dandapat",
    name: "Rishiraj Dandapat",
    fullName: "Rishiraj Dandapat",
    initials: "RD",
    branch: "EE",
    meta: "Electrical Engg. (EE)",
    tag: "VICE PRESIDENT",
    email: "rishirajdandpat@gmail.com",
    quote:
      "Wait, was that magic smoke from the breadboard or just high-frequency innovation?",
    photo: "",
    linkedin: "https://www.linkedin.com/in/rishiraj-dandapat",
    instagram: "https://www.instagram.com/rishiraj.dandapat",
  },
  {
    id: "laxmi-sathvika-chenna",
    name: "Laxmi Sathvika Chenna",
    fullName: "Laxmi Sathvika Chenna",
    initials: "LC",
    branch: "EC",
    meta: "Electronics & Comm. (EC)",
    tag: "SECRETARY",
    quote:
      "Keeping clock skew at zero and club chaos strictly below the noise floor.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/laxmi-sathvika-chenna",
    instagram: "https://www.instagram.com/laxmi.sathvika",
  },
  {
    id: "dibyajyoti-patra",
    name: "Dibyajyoti Patra",
    fullName: "Dibyajyoti Patra",
    initials: "DP",
    branch: "EE",
    meta: "Electrical Engg. (EE)",
    tag: "TECH LEAD",
    quote:
      "Fluent in English, Hindi, and 400-line SystemVerilog timing constraints.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/dibyajyoti-patra",
    instagram: "https://www.instagram.com/dibyajyoti.patra",
  },
  {
    id: "ishaan-panda",
    name: "Ishaan Panda",
    fullName: "Ishaan Panda",
    initials: "IP",
    branch: "EC",
    meta: "Electronics & Comm. (EC)",
    tag: "TREASURER",
    quote:
      "Balancing hardware budgets faster than a 5nm carry-lookahead adder.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/ishaan-panda",
    instagram: "https://www.instagram.com/ishaan.panda",
  },
  {
    id: "chinta-pavan-sai",
    name: "Chinta Pavan Sai",
    fullName: "Chinta Pavan Sai",
    initials: "CP",
    branch: "EC",
    meta: "Electronics & Comm. (EC)",
    tag: "MANAGEMENT LEAD",
    quote:
      "Can route 70 teams through a venue faster than Vivado routes an FPGA.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/chinta-pavan-sai",
    instagram: "https://www.instagram.com/chinta.pavan.sai",
  },
  {
    id: "anshika-rajput",
    name: "Anshika Rajput",
    fullName: "Anshika Rajput",
    initials: "AR",
    branch: "EI",
    meta: "Electronics & Inst. (EI)",
    tag: "DESIGN LEAD",
    quote:
      "Turning messy schematic netlists into museum-grade aesthetics since Day 1.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/anshika-rajput",
    instagram: "https://www.instagram.com/anshika.rajput",
  },
  {
    id: "anik-roy",
    name: "Anik Roy",
    fullName: "Anik Roy",
    initials: "AR",
    branch: "EC",
    meta: "Electronics & Comm. (EC)",
    tag: "PR LEAD",
    quote:
      "High gain, zero attenuation—broadcasting Short Circuit on every frequency.",
    photo: "",
    linkedin: "https://www.linkedin.com/in/anik-roy",
    instagram: "https://www.instagram.com/anik.roy",
  },
];

export const BRANCH_META: Record<
  BranchCode,
  { title: string; isGold: boolean }
> = {
  EC: { title: "Electronics & Communication", isGold: true },
  EE: { title: "Electrical Engineering", isGold: false },
  EI: { title: "Electronics & Instrumentation", isGold: false },
};

export const DIRECTORY_YEARS: readonly DirectoryYearGroup[] = [
  {
    key: "4th",
    subsection: "SUBSECTION 01",
    heading: "4th Year Members",
    branches: {
      EC: [
        "Anish Samal",
        "Tanuj Patnaik Manapuram",
        "Arkapravo Dey",
        "Siddharth Sahoo",
        "Suchismita Naik",
      ],
      EE: ["Amol Ajit Munot", "Paulika Rath"],
      EI: ["Yashraj Debnath", "Pranav Srinivasan", "Nikita Singh"],
    },
  },
  {
    key: "3rd",
    subsection: "SUBSECTION 02",
    heading: "3rd Year Members",
    branches: {
      EC: [
        "Ishaan Panda",
        "Chinta Pavan Sai",
        "Laxmi Satvika Chenna",
        "Anik Roy",
        "Gandham Namitha Shree",
        "Pothuganti Divyasree",
        "Peesu Swaranjith Reddy",
        "Korra Reethika",
        "Settipalli Sai Swetha",
        "Nirupama Sahu",
        "Vipul Sahu",
        "Ananya Banawanshi",
        "Kamineni Vashistha Sai",
      ],
      EE: [
        "Rishiraj Dandpat",
        "Dibyajyoti Patra",
        "Ved Raj",
        "Sidhdheswar Sahoo",
        "Chinmaya Kumar Nanda",
        "Saran Tej Chappali",
        "Tapaswini Panda",
        "Kota Chetan Sai",
        "Pulkit Barik",
      ],
      EI: [
        "Sanjog Kumar Rath",
        "Anshika Rajput",
        "Nandyala Ananya Reddy",
        "Sumit Kumar Singh",
      ],
    },
  },
  {
    key: "2nd",
    subsection: "SUBSECTION 03",
    heading: "2nd Year Members",
    branches: {
      EC: [
        "Asmit Maharana",
        "Pradeep Dubey",
        "Abhijeet Patil",
        "Nishant Kumar Sahu",
        "Jigness Mishra",
        "Siddhesh Chandrakant",
        "Ashwin Vedam",
        "Aryan Bharti",
        "Subhamjeet Sahoo",
        "Amlan Mishra",
      ],
      EE: [
        "Tamanna Bhanja",
        "Anom Chahande",
        "Shaik Md Khayum Suhan",
        "Madhushree Manik",
        "Bhupendra Sahu",
        "Ankita Dalei",
        "Disha S",
        "Sonali Maharana",
        "Sanjhivvarshan",
      ],
      EI: [
        "Shreeya Sahoo",
        "Samannay Mondal",
        "Prasad Dahore",
        "Srichandan Parida",
        "Saumya Pawar",
        "Tanishi Joshi",
        "Sambit Balabantray",
        "Prayas Bag",
        "Tamanna Kumari",
      ],
    },
  },
];

/** Plug-in photo lookup keyed by exact roster name */
export const MEMBER_PHOTOS: Record<string, string> = {};

/** Plug-in LinkedIn lookup keyed by exact roster name */
export const MEMBER_LINKEDIN: Record<string, string> = {};

/** Explicit initials overrides to guarantee consistency across EB & directory */
const MEMBER_INITIALS_OVERRIDE: Record<string, string> = {
  "Chinta Pavan Sai": "CP",
};

/** Maps roster spellings to Executive Body IDs for 3rd-year overlap inheritance */
const ROSTER_TO_EB_ID: Record<string, string> = {
  "Ishaan Panda": "ishaan-panda",
  "Chinta Pavan Sai": "chinta-pavan-sai",
  "Laxmi Satvika Chenna": "laxmi-sathvika-chenna",
  "Laxmi Sathvika Chenna": "laxmi-sathvika-chenna",
  "Anik Roy": "anik-roy",
  "Rishiraj Dandpat": "rishiraj-dandapat",
  "Rishiraj Dandapat": "rishiraj-dandapat",
  "Dibyajyoti Patra": "dibyajyoti-patra",
  "Sanjog Kumar Rath": "sanjog-rath",
  "Anshika Rajput": "anshika-rajput",
};

const YEAR_META: Record<YearKey, { spineLabel: string; shortLabel: string }> = {
  "4th": { spineLabel: "4TH YEAR", shortLabel: "4th Yr" },
  "3rd": { spineLabel: "3RD YEAR", shortLabel: "3rd Yr" },
  "2nd": { spineLabel: "2ND YEAR", shortLabel: "2nd Yr" },
};

const BRANCH_ORDER: readonly BranchCode[] = ["EC", "EE", "EI"];

function toTitleRole(tag: string): string {
  return tag
    .toLowerCase()
    .split(/\s+/)
    .map((word) =>
      word === "pr" ? "PR" : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
}

function getInitials(name: string): string {
  if (MEMBER_INITIALS_OVERRIDE[name]) {
    return MEMBER_INITIALS_OVERRIDE[name];
  }
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const COHORT_GROUPS: readonly CohortGroup[] = DIRECTORY_YEARS.map(
  (group) => {
    const yearMeta = YEAR_META[group.key];
    let counter = 0;
    const members: RosterMember[] = [];

    for (const branch of BRANCH_ORDER) {
      for (const name of group.branches[branch] ?? []) {
        counter += 1;
        const ebId = group.key === "3rd" ? ROSTER_TO_EB_ID[name] : undefined;
        const ebMember = ebId
          ? EXECUTIVE_BODY.find((eb) => eb.id === ebId)
          : undefined;

        const photo = MEMBER_PHOTOS[name] || ebMember?.photo || "";
        const linkedin =
          MEMBER_LINKEDIN[name] ||
          ebMember?.linkedin ||
          `https://www.linkedin.com/in/${slugifyName(name)}`;
        const initials = ebMember?.initials || getInitials(name);
        const subtitle = ebMember
          ? `${toTitleRole(ebMember.tag)} · ${branch}`
          : `${yearMeta.shortLabel} · ${branch}`;

        members.push({
          id: `${group.key}-${branch}-${slugifyName(name)}`,
          index: counter,
          indexLabel: `#${String(counter).padStart(2, "0")}`,
          name,
          initials,
          yearKey: group.key,
          yearShort: yearMeta.shortLabel,
          branch,
          department: `${BRANCH_META[branch].title} (${branch})`,
          photo,
          linkedin,
          subtitle,
          ebMember,
        });
      }
    }

    return {
      key: group.key,
      spineLabel: yearMeta.spineLabel,
      heading: group.heading,
      members,
    };
  },
);
