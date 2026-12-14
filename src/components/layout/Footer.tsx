const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Domains", href: "#domains" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#8fb8ff]/15 bg-[#080c17]/80 py-10 text-slate-300 backdrop-blur-xs">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div>
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight"
          >
            <span className="text-white">Short </span>
            <span className="text-[#7BC4FA]">Circuit</span>
          </a>
          <p className="mt-1 text-xs text-slate-400">
            Official Electronics Club · NIT Rourkela
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2 text-sm"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
