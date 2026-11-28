# Robayet Hossain — Premium Personal Portfolio

Next.js 16 + React 19 + TypeScript + Tailwind CSS v4. Single-page portfolio for
Md. Robayet Hossain (Robotics • Technology • Innovation).

## Content source of truth

All facts come from `Robayet_Hossain_Scholarship_CV__2__8_mh2c.pdf` or the project
brief. Content lives in `src/data/site.ts` — edit there, not in components.

## Known verification flags (do NOT "fix" by guessing)

- **BUET Robo Carnival result:** the brief says 2025 / 6th place; the CV says 2026 /
  7th place (via organizer email). Neither is published as confirmed — the
  Achievements section shows a "Result under verification" notice until Robayet
  confirms the correct year + place.
- **Media Secretary dates (2025–2026):** supplied in the brief but not dated in
  the CV, so no dates are shown on the roles.
- **NRC Top 20:** shown as "as reported by the participant".
- **Prompt Engineering / Prompt Specialist:** user-provided experience only, no
  proficiency or certification claimed.

## Replaceable assets

- Hero photos (real, supplied): `public/hero/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`
  — shown in a 4.5s cross-dissolve slideshow (`src/components/HeroSlideshow.tsx`).
- Project photos (TEMPORARY Unsplash placeholders): `public/projects/fire-fighting.jpg`,
  `line-following.jpg`, `robo-soccer.jpg` — replace the files, keep the filenames.
- Certificate images: placeholders only; no certificate scans were supplied.

## Contact form

No backend is configured. The form validates, then opens the visitor's own email
app with a pre-filled message to robayatratul@gmail.com (mailto fallback), and
says so on the page. It never pretends a message was sent.

## Social links

None supplied — `SITE.socials` in `src/data/site.ts` is empty, so no social
icons render. Add URLs there to show them.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## V2 redesign (2026-11-28) — video-style rebuild

Structure, motion and art direction follow the SmartList landing-page video
the user supplied: huge bold hero headline + floating white fact cards with
soft shadows, dotted grids, hand-drawn curved connector lines, soft pastel
blobs, pill buttons, alternating feature bands, tilted pastel cards for
achievements, and a dark navy CTA footer. Content, images and facts are
unchanged from v1 (same `src/data/site.ts`).

Decor artwork — the 6 images the user sent with the video, in
`public/decor/`, all animated and blended with `mix-blend-multiply` so their
white backgrounds disappear on light sections:
- `circuit-ring.jpg` — hero + contact, sways + cyan glow pulse
- `hexagons.jpg` — About + Skills edges, slow horizontal drift + glow
- `gears.jpg` — Projects, circular-cropped medallions rotating slowly
  (46s / 60s reverse) + royal glow
- `circuit-board.jpg` — hero background texture, slow pan
- `blue-geometry.jpg` — hero background accent, slow drift
- `circuit-corners.jpg` — Experience band + Education corners, float + glow

Motion system (`src/app/globals.css` + `src/components/decor.tsx`):
float / float-soft / sway / drift / spin-slow / glow-pulse keyframes,
`Reveal` variants (up/left/right/scale/tilt), `Parallax` (rAF scroll drift),
`Dots`, `Blob` (morphing), `CurvedLoop` (draw-on-reveal), `DecorImg`.
Hero floating cards also follow the mouse (pointer parallax, rAF-throttled).
All motion is disabled under `prefers-reduced-motion`.
