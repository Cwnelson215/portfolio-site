# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repo Is

The personal portfolio website — a **static** site built with **Astro 6** (App `astro.config.mjs`
has no SSR adapter, so it ships a pre-rendered SSG build to `dist/`). Uses **React 19** islands
(`@astrojs/react`) for interactive components, **MDX** (`@astrojs/mdx`) for content, and
**Tailwind CSS v4** wired through the Vite plugin (`@tailwindcss/vite`). No backend, no database.

## Commands

```bash
npm install        # Install dependencies (Node >= 22.12.0, see package.json engines)
npm run dev        # Astro dev server (http://localhost:4321)
npm run build      # Static production build → dist/
npm run preview    # Serve the built dist/ locally
```

## Structure

- `src/pages/` — Astro file-based routes
- `src/layouts/` — shared page layouts
- `src/components/` — Astro + React components
- `src/content/` + `src/content.config.ts` — Astro content collections (MDX):
  - `log/` — the main case studies as short blog posts (the résumé projects), shown in the sidebar as `log/<id>.md`
  - `projects/` — secondary write-ups (everything else), listed under `projects/`
- Layout is an "IDE shell" (design B1): `BaseLayout.astro` = file-tree `Sidebar.astro` + tab strip + status bar; theme tokens in `src/styles/global.css`
- Every log/projects entry has a `status` (stage tag; values and colours in `src/lib/status.ts`) plus an optional `statusNote`
- Screenshots live in `src/assets/shots/<id>/*.webp` and are listed under `images:` in the entry's frontmatter (first = card cover; `kind: "phone"` for portrait shots). Capture them from local runs with fake data only, never from logged-in production accounts
- Balloon is client work: keep `log/balloon.mdx` generic — never name the employer, titles, figures or catalog size
- `public/resume.pdf` is a copy of `~/Dev/resume/Carter-Nelson-Resume.pdf` (the user chose to publish it as is, employer name included); re-copy it after rebuilding the résumé. The Balloon post itself stays generic
- `src/styles/` — Tailwind / global CSS
- `public/` — static assets served as-is
- `dist/` — build output (generated)

## Deployment

Targets k3s at `https://cwnel.com`, **not deployed yet**. `Dockerfile` builds the site and serves
`dist/` with unprivileged nginx on port 8080 (`nginx.conf`); manifests are in `k8s/base` +
`k8s/overlays/prod` (namespace `portfolio-site`). `.github/workflows/deploy.yml` builds, pushes to
GHCR and applies on every push to `main`. It needs the `KUBECONFIG` and `TS_AUTHKEY` repo secrets;
the app itself has no secrets or database. See the parent `~/Dev/portfolio/CLAUDE.md` for the platform.
