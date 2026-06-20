# Somnath Pal — Portfolio

A premium, animated developer portfolio built with React (Vite), Tailwind CSS, and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

The output goes to `dist/` — deployable as-is to Netlify, Vercel, or any static host.

## Where things live

- `src/data/portfolioData.js` — every piece of text content (name, projects, skills, education, certifications, terminal copy). Edit this file to update content without touching components.
- `src/components/sections/` — one file per page section (Hero, About, SkillsGalaxy, Projects, Journey, Education, Certifications, Terminal, Contact).
- `src/components/effects/` — Loader, custom cursor, background aurora/grid/particles, Konami easter egg.
- `src/components/layout/` — Navbar, command palette (Ctrl/Cmd + K), footer, scroll progress bar.
- `public/Somnath_Pal_Resume.pdf` — the resume served by the "Resume" buttons and the command palette. Replace this file (keep the same name) to update the downloadable resume.

## Notes

- No real screenshots were available for the projects, so each project preview is a stylized abstract graphic (icon + gradient) rather than a fabricated screenshot. Swap in real screenshots by editing `src/components/sections/ProjectPreview.jsx` and the project's `architecture` field in `portfolioData.js` if you'd like to use actual images instead.
- The contact form opens the visitor's email client with a pre-filled message (`mailto:`) since this is a static frontend with no backend — nothing is silently submitted anywhere.
- Live demo links are only set for Music Wave currently; add `live` URLs in `portfolioData.js` for the other projects once they're deployed somewhere public.
