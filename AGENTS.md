# AGENTS.md

Guidance for coding agents working in **Project Zenith** (`Short Circuit — NIT Rourkela`).

## 1. Project Overview
- **Subject:** Official single-page website for **Short Circuit**, the VLSI & Hardware Design / Robotics Club of NIT Rourkela (`shortcircuit978@gmail.com`).
- **Stack:** Next.js `16.4.6` (App Router, Turbopack), React `19.3.0`, TypeScript `^5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `motion` `^14.14.0`, `lucide-react` `^1.85.0`.
- **Entry Points:**
  - [src/app/layout.tsx](src/app/layout.tsx): Loads `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Fraunces` (italic) via `next/font/google`, wraps the app in `SiliconFabProvider`, and mounts `LiveSiliconFabBackground` at `z-0` behind page content (`relative z-[1]`).
  - [src/app/page.tsx](src/app/page.tsx): Composes `Navbar`, `Hero`, `About`, `Domains`, `Projects`, `Events` (which also hosts the Achievements Vault Gate + 3D corridor), `Team`, `Gallery`, `Contact`, and `Footer`, separated by `PcbSectionDivider`.

## 2. Commands
Run from repository root (`/home/rocks_d_rahul/projects/zenith` / project root):

```bash
npm run dev     # Start Next.js dev server (Turbopack)
npm run lint    # Run ESLint
npm run build   # Run Next.js production build & TypeScript check
npm run start   # Serve production build
```

Always run `npm run lint && npm run build` after code changes and verify zero errors before wrapping up.

## 3. Repository Structure

```text
src/
├── app/
│   ├── globals.css                     # Design tokens, grid utilities, global animations
│   ├── layout.tsx                      # Fonts, metadata, SiliconFabProvider + background mount
│   └── page.tsx                        # Main single-page composition
├── assets/images/                      # Static image assets (hero.png, logo.jpeg, pine-gorge-bg.jpg)
├── components/
│   ├── background/
│   │   ├── LiveSiliconFabBackground.tsx
│   │   ├── ManhattanPcbCanvas.tsx
│   │   └── SiliconFabContext.tsx
│   ├── layout/
│   │   ├── Footer.tsx                  # Footer trace divider, 4-col grid, sign-off + PineGorgeSquall
│   │   ├── Navbar.tsx
│   │   ├── PineGorgeSquall.tsx         # Interactive storm canvas finale
│   │   └── pineGorgeSquall.css
│   ├── sections/
│   │   ├── index.ts                    # Barrel exports for page sections
│   │   ├── hero/
│   │   ├── about/
│   │   ├── domains/
│   │   ├── projects/
│   │   ├── events/                     # Horizontal Events strip + Vault/Achievements track
│   │   ├── achievements/               # SiliconVaultGate, AchievementCorridor, AchievementArtwork
│   │   ├── team/                       # Section 01 Executive Body + Section 02 Cohort Blade Accordion
│   │   ├── gallery/
│   │   └── contact/                    # Two-column signal bus form + SignalOscilloscope
│   └── ui/
│       ├── PcbSectionDivider.tsx
│       └── SectionHeader.tsx             # Shared SectionEyebrow + section heading primitives
├── data/                               # Typed section data (about, achievements, domains, events, projects, team)
└── hooks/                              # Custom hooks (e.g., useProjectsMotion.ts)
```

Path alias: `@/*` resolves to `./src/*` (`tsconfig.json`).

## 4. Design System ("Live Silicon Fab")
Defined in [src/app/globals.css](src/app/globals.css):
- **Substrate & Surfaces:** `--sc-ink: #080c17`, `--sc-ink-card: #0b1020`, `--sc-navy: #12214f` (Team cards use `#0c1224` / `#121c38 -> #090e1c` cobalt-navy CAD grid).
- **Accents:** ENIG Gold `--sc-yellow: #ffc93c`, `--sc-gold: #f5d565`, `--sc-amber: #ff9f1c`, Cobalt `--sc-blue: #2f5bff`, Signal Blue `--sc-blue-glow: #4a73ff`, Sky `--sc-sky: #7bc4fa`, Wafer Mist `--sc-wafer-mist: #8fb8ff`.
- **Text:** `--sc-text: #f4f7fa`, `--sc-muted: #b8c2dc`.
- **Typography:**
  - Headings & names: `--font-display` (`Space Grotesk`)
  - Body text: `--font-sans` (`Inter`)
  - Labels, indexes, pins, tags: `--font-mono` (`JetBrains Mono`)
  - Club motto: `--font-fraunces` (`Fraunces`, italic)

Keep section `<section>` wrappers `bg-transparent` so the persistent `LiveSiliconFabBackground` substrate shows through consistently.

## 5. Section Conventions & Hard Constraints
- **Shared Header Primitives:** Use `SectionEyebrow` from `src/components/ui/SectionHeader.tsx` and `PcbSectionDivider` from `src/components/ui/PcbSectionDivider.tsx` instead of duplicating custom dividers or numbered eyebrow headers.
- **Team Section (`src/components/sections/team/` & `src/data/team.ts`):**
  - Keep integrated inside Next.js components (no standalone static `teams_page.html`).
  - Do **not** render `FacultyAdvisorCard`, an Alumni directory, or GitHub links/icons.
  - Do **not** render dummy `PORTRAIT` placeholders, rotating dashed-ring monograms, stacked circular mini-avatars on collapsed spines, or `Yr · Branch` subtitle clutter inside Section 02 cards.
  - Maintain uniform card dimensions: `auto-rows-fr` on Section 01 Executive Body grid, and fixed `grid-auto-rows` with `align-content: start` in `cohortMembers.css` so partial pages (e.g., `#09`–`#10`) never stretch vertically.
  - Preserve the exact 64-member roster (`10` 4th-year + `26` 3rd-year + `28` 2nd-year) and explicit initials overrides (e.g., `"CP"` for Chinta Pavan Sai).
- **Contact & Footer (`src/components/sections/contact/`, `src/components/layout/Footer.tsx`, `PineGorgeSquall.tsx`):**
  - Keep GitHub icons/links omitted.
  - `PineGorgeSquall` uses `src/assets/images/pine-gorge-bg.jpg` with an `IntersectionObserver` pause guard when scrolled out of view.
- **Accessibility & Motion:**
  - Respect `prefers-reduced-motion: reduce` across CSS and canvas animations.
  - Disable pointer-tracking sheen/parallax on `(pointer: coarse)` devices.
  - Clean up `requestAnimationFrame` loops, `ResizeObserver`s, and event listeners on unmount.
  - Provide visible `#ffc93c` focus outlines (`:focus-visible`) on interactive controls.

## 6. Git & Branching Workflow
- Branch off up-to-date `main` (`git fetch origin && git checkout -B <branch> origin/main`) for each feature or section update.
- Keep commits scoped to the feature and verify `npm run lint && npm run build` before pushing and opening a PR against `main`.
