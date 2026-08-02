# Ismaeel K. — Portfolio

A minimal, production-quality personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Stack

- **React 19 + TypeScript** — component architecture
- **Vite** — build tooling
- **Tailwind CSS v4** — styling, via `@tailwindcss/vite` (no separate config file — theme tokens live in `src/index.css`)
- **Framer Motion** — subtle, restrained animation (fade-up, hover elevation)
- **lucide-react** — iconography

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
```

## Structure

```
src/
  components/       UI sections (Hero, About, Projects, Contact, etc.)
  components/ui/     Small reusable primitives (Container, Badge, SectionHeading)
  data/              Content, kept separate from UI — edit here to update copy
  hooks/             useTheme (dark/light mode), useGithubStats (live GitHub API)
  types/             Shared TypeScript interfaces
```

## Customizing content

All copy and structured content (skills, projects, experience, education, research,
social links) lives in `src/data/*.ts`. Update those files — no need to touch components
to change text, add a project, or add a skill.

## Before you deploy

1. **Resume**: drop your resume PDF at `public/resume.pdf` (the Resume buttons link to `/resume.pdf`).
2. **Domain / OG tags**: `index.html` has placeholder URLs (`https://ismaeel-k.dev`) — update
   the canonical link, Open Graph tags, and the JSON-LD block once you have a real domain.
3. **Social links**: update `src/data/social.ts` with your real LinkedIn URL and email.
4. **GitHub section**: `src/hooks/useGithubStats.ts` fetches live data from the public GitHub API
   for the username set in `src/data/social.ts` (`githubUsername`) — no token required, but it is
   rate-limited (60 requests/hour per IP) since it's unauthenticated.
5. **og-image**: add a `public/og-image.png` (1200×630) for link previews, or remove the meta tags
   referencing it in `index.html`.

## Accessibility & performance notes

- Skip-to-content link, visible focus rings, `prefers-reduced-motion` respected.
- Semantic landmarks (`header`, `main`, `nav`, `footer`) and labeled sections.
- Dark mode persists to `localStorage` and applies before first paint (inline script in `index.html`)
  to avoid a flash of the wrong theme.
- No render-blocking fonts beyond the single Inter family requested in the brief.
