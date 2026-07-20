# CineEdit — Video Editor Portfolio

A cinematic, streaming-platform-style portfolio for a professional video editor, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP-ready structure and Lenis smooth scroll.

## Highlights

- **Interactive "Project Collections" experience** — 5 floating collection posters with independent drift animation and mouse parallax. Hover to preview a silent looping video and see the film count; click to expand into a dedicated collection view while sibling posters blur and fade.
- **Premium fullscreen video player** — title, client, category, previous/next controls, full keyboard navigation (`Esc` to close, `←`/`→` to navigate).
- **Typed content layer** — every collection, category and project lives in `src/lib/projects.ts` as plain TypeScript objects (no JSON), with reusable interfaces (`Collection`, `ProjectCategory`, `Project`).
- **Cinematic art direction** — near-black (`#050505`) canvas, glassmorphism panels, soft accent glows per collection, film-grain overlay, vignette, custom magnetic cursor, and a condensed poster-style display face paired with a monospace "timecode" caption face.

## Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion (shared layout transitions, scroll-triggered reveals)
- Lenis (smooth scrolling, paused automatically while a modal is open)
- GSAP (installed and ready for any additional scroll-linked timelines)

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts, smooth scroll, grain/vignette, cursor
    page.tsx           Assembles Header, Hero, WorkSection, About, Footer
    globals.css        Design tokens, glass utilities, grain/vignette/cursor CSS
  components/
    Header.tsx          Fixed nav + scroll progress bar
    Hero.tsx             Cinematic intro
    WorkSection.tsx      Orchestrates the poster field + collection detail overlay
    PosterField.tsx      Scattered/stacked layout + mouse parallax for the 5 posters
    PosterCard.tsx       Individual floating collection poster (hover preview, glow)
    CollectionDetail.tsx Expanded collection view (hero banner, category tabs, grid)
    ProjectCard.tsx      Individual project thumbnail with hover preview
    VideoModal.tsx        Fullscreen player with prev/next + keyboard navigation
    About.tsx / Footer.tsx / Marquee.tsx / CustomCursor.tsx / GrainOverlay.tsx / SmoothScroll.tsx
  lib/
    projects.ts          All collection/category/project data + typed interfaces
    utils.ts              Small formatting helpers
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Deployment

This project is ready to deploy on **Vercel** with zero configuration:

1. Push this repository to GitHub.
2. Import it in Vercel.
3. Deploy — no environment variables are required. All video assets are streamed directly from the public Supabase Storage bucket referenced in `src/lib/projects.ts`.

## Content

All five collections and every project video URL are defined in `src/lib/projects.ts`:

1. **Netlush Technologies** — 4 films
2. **Modern Computerz** — Advertisements (6) + Installation Projects (5)
3. **Pohar Community & Paramedical College** — 2 films
4. **PSKL Lilliput** — 1 film
5. **JK Solar** — 1 film

To add or edit a project, update the relevant `Collection` object in `projects.ts` — every UI surface (poster counts, category tabs, grid, player navigation) reads from that single source of truth.
