# Nikhil Nandakumar — Animated Portfolio

**Live:** [animated-portfolio-nine-rho.vercel.app](https://animated-portfolio-nine-rho.vercel.app/)

A scroll-driven road trip through my work: **golden hour → night shift → sunrise**, drawn live in a single `<canvas>`.

This is the animated sibling of my [human model card portfolio](https://ai-engineer-portfolio-ten-kohl.vercel.app/) — same verified story, completely different ride. As you scroll, a hand-drawn hatchback drives across the page, the sun sets, stars come out, the moon rises, and the sky breaks into sunrise by the contact section. The tagline sets the tone: **Still in training. Already shipping.**

## The journey

| Stop | Section | Sky |
| ---- | ------- | --- |
| 00 | Depart / hero | Golden hour |
| 01 | The driver | Sunset into dusk |
| 02 | Under the hood / toolkit | Dusk into night |
| 03 | The stops / three projects | Deep night, moon high |
| 04 | Road log / education + principles | Pre-dawn, moon setting |
| 05 | Sunrise / contact | Full sunrise |

The three project postcards are real, verified work:

- **Apex Utility** — a live 14-page client site (HTML, CSS, JavaScript, Bootstrap, AOS.js), built and deployed end to end.
- **Minimal Todo** — a Flutter/Dart task app built around focus, offline by design.
- **Text-to-LinkedIn Generator** — an ongoing NLP learning project (Python, custom CSV dataset, Google Colab), presented honestly as work in progress.

Each postcard links to the matching case study on the model card site.

## How the scene works

Everything is procedural Canvas 2D — no images, no animation libraries.

- `src/components/scene/palette.ts` — nine time-of-day keyframes (sky, ridges, road, glow, stars, moon) interpolated into a live palette.
- `src/components/scene/world.ts` — seeded world data: stars, clouds, trees, parallax ridge profiles.
- `src/components/scene/draw-backdrop.ts` — sky, sun/moon arc, twinkling stars, clouds, three parallax ridges, telephone poles and wires, road and lane dashes.
- `src/components/scene/draw-car.ts` — the cream hatchback with roof-rack luggage, spinning wheels, headlight beam, tail-light glow and exhaust puffs, plus the foreground grass.
- `src/components/scene/index.ts` — the controller. It maps the scroll eye-line against `data-sky` anchors placed through the page, redraws on scroll/resize, and runs a slow ambient tick for star twinkle. It does not burn 60 fps while idle.

The layout is deliberately two-column on desktop (sticky paper cards on the left, scene on the right) and natural flow on mobile. The scene pauses completely for `prefers-reduced-motion` and when JavaScript is unavailable, falling back to a clean paper edition. There is also a `noscript` fallback, keyboard-visible focus styles and zero horizontal overflow at tested widths.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- `next/font` — Fraunces (display), DM Sans (body), Space Mono (labels)
- Canvas 2D, hand-rolled scroll controller, IntersectionObserver reveals
- Deployed on Vercel

No animation libraries, no tracker scripts, no external images.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The `dev`/`build` scripts use `--webpack`. On this Windows machine native SWC is blocked by Application Control, so the project builds through the WASM fallback; the scripts keep that path working without extra flags. On macOS/Linux the same scripts work normally.

Production build:

```bash
npm run build
npm run start
```

## Deploy

The site is a static-friendly Next.js app with no environment variables. Import the repo at [vercel.com/new](https://vercel.com/new), keep the default Next.js settings, and deploy.

## Structure

```
src/
  app/
    layout.tsx        fonts, metadata, skip link, noscript fallback
    page.tsx          scene + nav + journey stops + footer
    globals.css       design tokens, cards, motion, reduced-motion rules
    not-found.tsx     "wrong turn" 404
  components/
    scene/            procedural canvas engine
    Hero.tsx          stop 00
    Driver.tsx        stop 01
    Toolkit.tsx       stop 02
    Stops.tsx         stop 03 chapter + project stack
    ProjectCard.tsx
    RoadLog.tsx       stop 04
    Contact.tsx       stop 05
    Footer.tsx
    JourneyNav.tsx    fixed top bar + stop rail + progress line
    RoadScene.tsx     canvas mount + sky anchor discovery
    Reveal.tsx        IntersectionObserver reveal
    CopyEmail.tsx
    Icons.tsx
public/
  Nikhil_Nandakumar_CV.pdf
```

## Links

- Live site: [animated-portfolio-nine-rho.vercel.app](https://animated-portfolio-nine-rho.vercel.app/)
- Source: [github.com/nikkkhil-here/animated-portfolio](https://github.com/nikkkhil-here/animated-portfolio)
- Sister site (human model card): [ai-engineer-portfolio-ten-kohl.vercel.app](https://ai-engineer-portfolio-ten-kohl.vercel.app/)
- GitHub: [github.com/nikkkhil-here](https://github.com/nikkkhil-here)
- LinkedIn: [linkedin.com/in/nikhil-nandakumar](https://www.linkedin.com/in/nikhil-nandakumar)
- Email: [nikhilnandakumar.18@gmail.com](mailto:nikhilnandakumar.18@gmail.com)

---

Built by Nikhil Nandakumar, Vadodara, Gujarat, India. All content is factual: live client work, a built personal app, and an experiment still in training. No invented metrics.
