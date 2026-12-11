# Himanshu Basra — Personal Portfolio

**Live site:** https://himanshu-basra.github.io

A single-page personal portfolio built with React, TypeScript, Vite and Tailwind CSS. It opens on a full-viewport (`100vh`) editorial poster splash hero and is styled throughout in a deep charcoal (`#1c1e1d`) and mint (`#7ef29d`) palette.

All site content lives in one typed data file, `src/data/portfolioData.ts`. All colours, fonts and radii come from a `ThemeTokens` object that is converted to CSS custom properties at runtime.

## Features

- **Poster splash hero:** a full-screen landing section with oversized mint display type, a slide-over navigation menu, a vertical scroll rail and corner contact details.
- **Single source of truth:** every piece of copy, every link, project, skill and experience entry is defined in `src/data/portfolioData.ts` and typed by `src/types/portfolio.ts`. Components hold no hardcoded content.
- **Tokenized theme system:** `src/themes/charcoalMint.ts` defines a `ThemeTokens` object. `themeToCssVars()` turns it into `--t-*` CSS variables that every component reads through Tailwind arbitrary values (for example `bg-[var(--t-bg-surface)]`).
- **Interactive filtering:** you can filter projects by tech using the tabs. Clicking a skill chip in the Skills section filters the Projects section to matching work.
- **One-click email copy:** the email address copies to the clipboard with inline confirmation, falling back to `mailto:` if the clipboard is unavailable.
- **Responsive:** the layout stacks cleanly down to small phone widths (about 390px).

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [lucide-react](https://lucide.dev/) icons

## Project Structure

```
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── resume.pdf
└── src/
    ├── App.tsx                 # Root layout: splash → navbar → sections → footer
    ├── main.tsx                # React entry point
    ├── index.css               # Tailwind import + global theme helper classes
    ├── vite-env.d.ts
    ├── assets/
    │   └── headshot.jpg
    ├── components/
    │   ├── SplashHero.tsx      # 100vh poster landing screen
    │   ├── Navbar.tsx
    │   ├── Hero.tsx            # #overview: bio, CTAs, profile summary card
    │   ├── ProjectsSection.tsx
    │   ├── SkillsSection.tsx
    │   ├── ExperienceEducationSection.tsx
    │   ├── BeyondCodeSection.tsx
    │   └── ContactSection.tsx
    ├── data/
    │   └── portfolioData.ts    # All site content
    ├── themes/
    │   ├── charcoalMint.ts     # Active theme (CHARCOAL_MINT_THEME)
    │   ├── index.ts            # Theme registry
    │   ├── themeUtils.ts       # ThemeTokens → CSS custom properties
    │   ├── navyEditorial.ts    # Alternate presets (not active)
    │   ├── obsidianGlass.ts
    │   ├── starterTemplate.ts
    │   └── tacticalSlate.ts
    └── types/
        ├── portfolio.ts        # Content types (PortfolioData, ProjectItem, …)
        └── theme.ts            # ThemeTokens type
```

## Getting Started

**Prerequisites:** Node.js 18 or newer, and npm.

```bash
git clone https://github.com/himanshu-basra/himanshu-basra.github.io.git
cd himanshu-basra.github.io
npm install
npm run dev
```

`npm run dev` starts the Vite dev server (by default at http://localhost:5173).

To create a production build:

```bash
npm run build     # type-checks with tsc, then builds to dist/
npm run preview   # serves the built dist/ locally
```

## Updating Content

- **Text, links, projects, skills, experience:** edit `src/data/portfolioData.ts`. To add a new field, add it to the matching interface in `src/types/portfolio.ts` first; the build fails on type mismatches.
- **Resume:** replace `public/resume.pdf` with your new file and keep the same filename. It's served at `/resume.pdf`.
- **Headshot:** replace `src/assets/headshot.jpg`.
- **Colours / fonts:** change the values in `src/themes/charcoalMint.ts`.

## Contact

- Email: [himanshu.basra@ucalgary.ca](mailto:himanshu.basra@ucalgary.ca)
- LinkedIn: [ca.linkedin.com/in/himanshu-basra](https://ca.linkedin.com/in/himanshu-basra)
