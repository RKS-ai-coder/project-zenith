export interface EventItem {
  title: string;
  copy: string;
  date: string;
  status: string;
}

export const EVENTS: EventItem[] = [
  {
    title: "PCB Design & Analog Circuit Design Workshop",
    copy: "Hands-on schematic design, PCB layout and analog circuit design with industry-standard tools.",
    date: "October",
    status: "Upcoming",
  },
  {
    title: "VLSI Guest Lecture Series",
    copy: "Expert-led conversations on the newest ideas, careers and research shaping chip design.",
    date: "February",
    status: "Upcoming",
  },
  {
    title: "Circuit Heist",
    copy: "Our flagship hardware hackathon at Innovision, open to builders from NIT Rourkela and beyond.",
    date: "March",
    status: "Flagship",
  },
  {
    title: "Verilog Design Contest",
    copy: "A competitive-programming-style sprint focused on Verilog, RTL and digital design.",
    date: "April",
    status: "Upcoming",
  },
];

// Academic calendar: July = 1 and June = 12.
export function getAcademicMonthPosition(date: string): number {
  const months = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];
  const calendarMonth = months.findIndex((month) =>
    date.toLowerCase().startsWith(month),
  );
  return calendarMonth < 0 ? 0 : (calendarMonth + 6) % 12;
}

export function getEventStatus(date: string): "Completed" | "Upcoming" {
  const now = new Date();
  const eventMonth = getAcademicMonthPosition(date);
  const currentMonth = (now.getMonth() + 6) % 12;
  return eventMonth < currentMonth ? "Completed" : "Upcoming";
}

export const orderedEvents = [...EVENTS].sort(
  (a, b) => getAcademicMonthPosition(a.date) - getAcademicMonthPosition(b.date),
);
