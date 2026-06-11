# Lukas Brandt — Fullstack Developer · Spring Boot Specialist

Landing page draft with a "Spring Boot in production" theme: the hero boots
like a Spring application (animated startup log), sections are framed as log
statements, the stack is an `application.yml`, projects report like running
services, and the contact section is a `curl` request.

## Stack

- **Vite 8 + React 19 + TypeScript** — app framework and tooling
- **GSAP + ScrollTrigger** — boot-sequence reveal, scroll-driven section
  reveals, and the request pulse travelling through the pipeline diagram

## Highlights

- Hero boot log types itself out line by line; skippable via button or Enter
- Request-lifecycle pipeline with an animated pulse (horizontal on desktop,
  vertical on mobile)
- Fully responsive, no horizontal overflow at any breakpoint
- `prefers-reduced-motion` respected: boot log and reveals render instantly

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
npm run preview  # serve the production build
npm run lint     # eslint
```
