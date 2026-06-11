# Lukas Berger — Spring Boot Backend Engineer

A modern, dark-themed landing page for a fictional fullstack developer
specialized in Spring Boot backends.

## Stack

- **Vite 8 + React 19 + TypeScript** — app framework and tooling
- **Three.js** — hero particle sculpture (torus-knot point cloud with mouse
  parallax and ambient dust), lazy-loaded so it stays out of the critical path
- **GSAP + ScrollTrigger** — hero intro timeline, scroll-driven section
  reveals, stat counters and code-line stagger animations

## Highlights

- Fully responsive: fluid `clamp()` typography, stacked layouts and a
  hamburger overlay menu on mobile, no horizontal overflow at any breakpoint
- `prefers-reduced-motion` respected across GSAP, Three.js and CSS animations
- Particle counts and pixel ratio capped on mobile for performance
- Accessible: semantic landmarks, focus-visible styles, aria labels,
  decorative visuals hidden from assistive tech

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run preview  # serve the production build
npm run lint     # eslint
```
