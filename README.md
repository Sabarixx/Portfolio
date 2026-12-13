<div align="center">

  <a href="https://portfolio-one-olive-b0kpafeagv.vercel.app">
    <img src="assets/banner.svg?v=2" alt="SABARI — Sabarish E Portfolio Banner" width="100%" />
  </a>

  <br /><br />

  <p align="center">
    <a href="https://portfolio-one-olive-b0kpafeagv.vercel.app"><img src="https://img.shields.io/badge/Vercel-Live%20Portfolio-7F011F?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Portfolio" /></a>
    <a href="https://astro.build/"><img src="https://img.shields.io/badge/Astro-v7-0E0E0E?style=for-the-badge&logo=astro&logoColor=white" alt="Astro" /></a>
    <a href="https://gsap.com/"><img src="https://img.shields.io/badge/Motion-GSAP%20%2B%20Lenis-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP and Lenis" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Typed%20Data-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://github.com/Sabarixx/Portfolio/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Sabarixx/Portfolio/ci.yml?branch=main&style=for-the-badge&label=Build%20CI&logo=githubactions&logoColor=white" alt="Build CI" /></a>
  </p>

  <p align="center">
    <b>Live Site:</b> <a href="https://portfolio-one-olive-b0kpafeagv.vercel.app"><b>https://portfolio-one-olive-b0kpafeagv.vercel.app</b></a>
    &nbsp;·&nbsp;
    <a href="https://portfolio-one-olive-b0kpafeagv.vercel.app/resume.pdf"><b>Resume (PDF)</b></a>
    &nbsp;·&nbsp;
    <a href="https://linkedin.com/in/sabarish-e-3617a7296"><b>LinkedIn</b></a>
  </p>

</div>

---

## 1. Overview

Personal engineering portfolio of **Sabarish E (`Sabari`)** — AI Developer & Software Engineer based in Chennai, India (B.E. Computer Science & Engineering, 2024–2028 · **8.28 CGPA**).

Built with **Astro**, **GSAP + ScrollTrigger**, **Lenis**, self-hosted typography, and custom editorial & blueprint SVG visuals to present shipped AI systems, interactive architecture diagrams, and direct internship contact in a zero-bloat static bundle.

---

## 2. Engineering & Design Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>Editorial + Blueprint Visual System</h4>
      <p>Centralized design tokens in <code>src/styles/tokens.css</code> pairing warm paper (<code>#F4F2EE</code>), charcoal ink (<code>#0E0E0E</code>), wine crimson (<code>#7F011F</code>), and cream (<code>#F5EBD0</code>) with SVG coordinate grids and dashed orbital schematics.</p>
    </td>
    <td width="50%" valign="top">
      <h4>Choreographed GSAP + Lenis Motion</h4>
      <p>Smooth scrolling via <code>Lenis</code> synchronized with <code>GSAP ScrollTrigger</code> for the boot curtain preloader, masked word reveals, stacked project deck, animated 5-stage circuit trace, and reduced-motion fallbacks.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>Self-Hosted Typography & Zero CDN Bloat</h4>
      <p>Bundles <code>Big Shoulders Display</code>, <code>Plus Jakarta Sans Variable</code>, and <code>JetBrains Mono Variable</code> directly via <code>@fontsource</code> alongside optimized WebP architectural visuals and Phosphor Icons.</p>
    </td>
    <td width="50%" valign="top">
      <h4>Typed Single-Source Content & Static Security</h4>
      <p>All projects, skills, services, certifications, timeline, and FAQs live in typed <code>src/data/portfolio.ts</code>, served with strict security headers via <code>vercel.json</code> and verified on every push by GitHub Actions.</p>
    </td>
  </tr>
</table>

---

## 3. Featured Systems Showcased

| # | System | Domain | Verified Highlight | Repository |
|---|---|---|---|---|
| `01` | **Agentic Code Fixer** | Agentic AI / DevTools | Closed-loop LangGraph repair pipeline with **40+ automated sandbox test cases** | [Sabarixx/agentic-code-fixer](https://github.com/Sabarixx/agentic-code-fixer) |
| `02` | **MLForge** | Machine Learning / Full-Stack | CSV preprocessing, 4-model training, JWT + bcrypt auth & Chart.js telemetry | [Sabarixx/ML_Forge](https://github.com/Sabarixx/ML_Forge) |
| `03` | **SchoolGPT** | Generative AI / Dual RAG | Dual-vector-store ChromaDB routing with grounded page-level citations | [Sabarixx/chatbot](https://github.com/Sabarixx/chatbot) |
| `04` | **SHADOW** | Voice AI / Speech | Offline-capable Whisper STT + Groq voice assistant (**45% lower response latency**) | [Sabarixx/Shadow_voice_assistant](https://github.com/Sabarixx/Shadow_voice_assistant) |

---

## 4. Repository Structure

```text
├── .github/workflows/ci.yml   # Node 22 build verification on push & PR
├── assets/banner.svg          # Repository README hero banner
├── public/
│   ├── images/                # Hero character cutout & architectural concept WebPs
│   ├── resume.pdf             # Self-hosted CV served at /resume.pdf
│   └── site.webmanifest       # PWA manifest & theme metadata
├── src/
│   ├── components/            # Modular Astro sections (Hero, Projects, Process, Skills, Contact...)
│   ├── data/portfolio.ts      # Typed single source of truth for all portfolio content
│   ├── layouts/BaseLayout.astro # SEO, Open Graph, JSON-LD schema & self-hosted fonts
│   ├── pages/index.astro      # Main page composition
│   ├── scripts/app.js         # Lenis + GSAP ScrollTrigger choreography & UI interactions
│   └── styles/                # Design tokens (tokens.css) & layout styles (global.css)
├── astro.config.mjs           # Static Astro build configuration
└── vercel.json                # Security & PDF caching headers for Vercel
```

---

## 5. Local Development

**Prerequisites:** Node.js `22+` and npm.

```bash
# 1. Clone the repository
git clone https://github.com/Sabarixx/Portfolio.git
cd Portfolio

# 2. Install exact dependencies
npm ci

# 3. Start local dev server (http://localhost:4321)
npm run dev

# 4. Build & preview production static output (dist/)
npm run build
npm run preview
```

---

## 6. Deployment & CI

- **Production Hosting:** Deployed statically on **Vercel** at [portfolio-one-olive-b0kpafeagv.vercel.app](https://portfolio-one-olive-b0kpafeagv.vercel.app) with response headers configured in [`vercel.json`](vercel.json) (and fallback Netlify config in [`netlify.toml`](netlify.toml)).
- **Continuous Integration:** Every push or pull request targeting `main` runs `npm ci && npm run build` via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

---

<div align="center">
  Built by <a href="https://github.com/Sabarixx"><b>Sabarish E</b></a> · Open to Software Engineering &amp; AI Development Internships
</div>
