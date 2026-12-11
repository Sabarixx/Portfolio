# SABARI — Developer Portfolio (`Sabarish E`)

Interactive personal portfolio built with **Astro**, **GSAP + ScrollTrigger**, **Lenis**, self-hosted typography, and custom editorial & blueprint SVG visuals.

## Project Structure

- `src/components/` — Modular Astro section components (`Hero`, `AboutIntro`, `Skills`, `Projects`, `Services`, `Process`, `EducationCerts`, `Journey`, `Faq`, `Contact`, `Header`, `Footer`, `Preloader`, `Icon`)
- `src/data/portfolio.ts` — Centralized portfolio content, links, resume specs, projects, skills, education, certifications, and FAQs
- `src/layouts/BaseLayout.astro` — Document layout, SEO/OG metadata, self-hosted fonts, custom cursor, and preloader bootstrap
- `src/pages/index.astro` — Main portfolio entrypoint
- `src/scripts/app.js` — Lenis smooth scroll, GSAP & ScrollTrigger animations, blueprint SVG traces, interactive filters, FAQ, and form handling
- `src/styles/` — Design tokens (`tokens.css`) and global styles (`global.css`)
- `public/images/` — Editorial illustrations and transparent hero character cutout
- `public/resume.pdf` — Resume PDF served at `/resume.pdf`

## Local Commands

```bash
npm install
npm run dev      # Start local dev server (http://localhost:4321)
npm run build    # Build production static site into dist/
npm run preview  # Preview production build locally
```

## Free Static Deployment

This project generates a pure static site (`dist/`), ready for zero-config deployment on any free static host:

### Vercel
1. Push this folder (`D:\portfolio`) to a GitHub repository.
2. Import the repository at **vercel.com/new**.
3. Framework preset is auto-detected as **Astro** (Build Command: `npm run build`, Output Directory: `dist`).
4. Click **Deploy**.

### Netlify
1. Import the GitHub repository at **app.netlify.com** (or drag-and-drop `dist/` via Netlify Drop).
2. Build Command: `npm run build` · Publish Directory: `dist`.

### Cloudflare Pages
1. Connect the GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Framework preset: **Astro** · Build command: `npm run build` · Output directory: `dist`.
