# Dolinaé — Immersive Brand Experience

A cinematic, scroll-driven landing page for Dolinaé natural lemonade.
Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, GSAP +
ScrollTrigger, Lenis smooth scrolling, and Framer Motion.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## The film

The defining interaction is the scroll-scrubbed hero film:

- The three supplied clips were joined into **one continuous 22-second
  sequence** (`public/film/dolinae-film.mp4`) with 1-second dissolves, so
  no clip boundary is ever perceptible.
- The file is encoded **all-intra** (every frame is a keyframe), which is
  what makes `currentTime` scrubbing frame-accurate and stutter-free in
  both directions.
- `FilmProvider` downloads the entire film (with a progress preloader)
  before interaction begins, so scrubbing never touches the network.
  Small screens receive a lighter 480p encode automatically.
- Scroll position → film time goes through a gentle lerp on the GSAP
  ticker, layered on Lenis, which gives the scrub its damped, camera-dolly
  weight.

## Structure

- `app/` — layout (local Ranade variable fonts), page, global styles
- `components/` — Hero (film), Navigation, Preloader, Cursor,
  Philosophy, Ingredients, Flavours, Benefits, Craft, Footer,
  SmoothScroll, FilmProvider, MagneticButton
- `lib/` — GSAP registration, reveal system, reduced-motion hook
- `public/brand/` — extracted Dolinaé wordmark (cream + dark), original badge
- `public/stills/` — frames pulled from the film for the editorial sections

## Accessibility

`prefers-reduced-motion` disables Lenis, the scrub, the cursor, and all
reveals (the hero becomes a calm autoplaying loop with static copy).
Semantic landmarks, visible focus states, and keyboard-reachable
navigation throughout.
