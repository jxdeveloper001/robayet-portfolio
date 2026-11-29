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

## V3 redesign (2026-11-28) — decor rebuilt in code, round glitch hero

Correction of a v2 mistake: the 6 reference images were pasted into the site
as JPGs. In v3 every one of those designs is REBUILT as crisp animated
vector code in `src/components/decor.tsx` — nothing is pasted in. The
`public/decor/` JPGs were deleted from the repo.

- `HexGrid` — honeycomb of blue hexagons (mixed sizes, stroked / pale-filled /
  solid royal, joint dots), fading to pale at the bottom, each cell pulsing.
  About + Skills edges.
- `CircuitRing` — gradient ring with tick marks, rotating dashed orbit,
  horizontal traces with 45° jogs ending in pulsing nodes, glowing. Hero +
  Achievements + Contact.
- `GearCluster` — generated gear teeth (12/8/7-tooth gears meshing,
  counter-rotating), dial gauges, traces. Projects medallions.
- `CircuitBoard` — seeded field of traces, ring nodes and end dots, slowly
  panning. Hero background.
- `DiagonalBars` — slanted royal/cyan bars + hairlines, the blue-geometry
  frame. Hero background.
- `CircuitCorner` (enriched) — more traces, nodes, rotating dashed arc, glow.
  Experience band + Education.

Hero: the slideshow is now a ROUND frame that floats gently, wrapped in a
gradient ring with two counter-rotating dashed orbits. Photo changes use a
GLITCH transition, not a cross-dissolve: on change the whole round container
shakes, slices and RGB-splits for ~0.58s, the new photo lands mid-glitch,
then it settles smooth (`src/components/HeroSlideshow.tsx` + glitch
keyframes in `globals.css`).

Fonts: display font is now Archivo (800/900 for the big headings, tight
tracking) — Space Grotesk removed; body stays Inter.

Motion is disabled under `prefers-reduced-motion` (instant photo swap, no
auto-advance, no glitch).

## V3.1 — relab structure (2026-11-28)

Structure now follows the "relab" influencer-agency reference the user
sent (content stays Robayet's own):

- Slim navy announcement strip above the nav (role · college · fields).
- Hero is CENTERED: eyebrow pill, huge Archivo headline with
  "Possibilities." as a tilted white-on-royal pill, centered subtext and
  pill buttons, then the round glitch slideshow in the middle with the
  four fact cards orbiting it left/right, and a row of robot chips
  (Fire Fighting / Line Following / Robo Soccer) under the circle.
- StatsStrip band after the tech strip: 2 national competitions,
  Top 20 Robo Soccer, 4.50 SSC GPA, 2 GCCRC roles.
- Projects: soft gradient panel with the heading centered and the three
  project photos floating tilted around it with #tags, then the cards in
  a snap carousel with Prev / Next buttons.

## V4 — video-reference motion system (2026-11-28)

The user sent three videos + one image and asked for the same-to-same
intro animation, effects, structure, hover/click behaviour and button /
container styles — with the earlier theme references kept light (halka)
and content + images staying Robayet's own.

- Hero headline word rotator (Careers video): the pill word rolls up and
  changes every 2.8s — "Possibilities." (royal) → "Robots." (cyan) →
  "Ideas." (navy). Headings get a letter/word-stagger reveal (Alchemy
  video): each word rises and settles in turn.
- Orbiting icon chips around the round photo (Alchemy hero): four small
  glowing chips (Bot / Cpu / Trophy / Zap) drifting at different radii.
  Handwritten accent (Roman video): Caveat font, "this is me :)" by the
  photo and a "— Robayet" signature in About.
- Achievements header rebuilt as the testimonials image: a white rounded
  panel with Robayet's own photos scattered tilted across the top (3 hero
  shots + 3 project images), small pill, two-tone centred heading, and
  the video's black pill button ("See My Journey" → #experience). No
  testimonials invented — the collage is his own photos.
- Experience rebuilt as Alchemy's "Three steps": a navy visual panel
  shows the active role (ghost number, status pill, tags); the roles are
  clickable steps — active is bold black with a royal progress underline
  that fills over 5s, the other stays faded grey. Steps auto-advance and
  pause on hover / under reduced motion.
- New FAQ section (Alchemy's two-column accordion, + / −): 6 questions,
  every answer a fact already on the site (CV / site.ts). First item
  starts open.
- Project dialog now morphs open (Roman video): the panel zooms in from
  0.94 + un-blurs while the backdrop fades. The hero robot chips are
  buttons — clicking one opens that project's dialog (custom
  `open-project` event).
- Buttons/containers site-wide: press effect (scale 0.97 on click),
  arrows slide on hover, card icons tilt + scale on hover. Footer CTA
  button is now a white pill on the navy footer.
- Earlier decor motifs kept but lighter: hero circuit board 0.12 → 0.07,
  diagonal bars 0.25 → 0.15, About hex grid 0.7 → 0.5, Contact ring
  0.8 → 0.6.

Verified locally (2026-11-28): word rotator cycles with pill-colour
change, stagger words settle, 6 collage tiles visible on desktop,
steps switch + progress bar fills, FAQ opens 1 item at a time, chip →
dialog morph opens, 56/56 reveals after a full scroll-through, 0
console errors, 0 horizontal overflow at 1440 and 390.

## V5 — Creatiwise structure from About down (2026-11-29)

User order: everything from About Me onward rebuilt like his new
Creatiwise reference image — same structure and theme, but OUR content
and OUR colors (navy/royal/cyan instead of the reference's black).
Hero and everything above About stays exactly as V4. Fewer details:
only the main things stay.

- About: pill + "Meet Robayet: Your Robotics Partner." + one tight
  paragraph + "— Robayet" signature; his own photos on the right
  (big + small tilted overlap + "Team GCCRC" chip); below, a navy
  banner with the real headline stat "Top 20 · Robo Soccer · NRC
  2026, IUBAT" and skill pills. The 4 interest cards and the navy
  "At a glance" panel are removed (facts live in Skills/Education).
- Experience: Creatiwise "How we work" — 4 tilted cards on a dotted
  serpentine path (01 Join GCCRC, 02 Media Secretary, 03 Compete,
  04 Organizing Secretary), handwritten "Ready for the next challenge!"
  note. The Alchemy auto-advancing steps panel is replaced.
- Skills: moved before Projects (reference flow) — a navy "What I Do"
  band with a 3×2 grid of dark cards: Python, HTML, Arduino, ESP32,
  Prompt Engineering, Media & Organization, each with an honest level
  pill. Circuit-board traces + gear cluster inside the band.
- Projects: clean white 3-card row (no carousel, no gradient panel),
  heading "Explore my most successful projects." The V4 morph dialog
  and hero-chip `open-project` event still work.
- Achievements: collage panel kept (it IS the testimonials structure),
  plus wavy lines, sparkle, gear; disclaimer paragraph removed.
- Education: ghost numbers 01/02 on the cards, gear + sparkle decor.
- FAQ / Contact / Footer: same content, restyled with sparkles, wavy
  lines, gears and the robot doodle.
- New code-built decor (decor.tsx): Sparkle (4-point star), WavyLines,
  Gear (single generated gear), DashedPath (dotted journey path with
  node dots), BotDoodle — all SVG/CSS, nothing pasted. Section order
  is now About → Experience → Skills → Projects → Achievements →
  Education → FAQ → Contact; NAV_LINKS reordered to match.

## V6 — hero rebuilt from the user's circuit-spread reference (2026-11-29)

User order: change the hero to his new reference image, add animation
inside the mechanism pattern, and change the pattern design slightly.

- New hero layout (reference order): soft light-cyan halo ellipse above
  a huge centred headline, the wide horizontal circuit spread with
  Robayet's photo in the centre ring, then the intro paragraph and the
  two buttons. Word rotator kept (the reference shows "Robots." in the
  cyan pill).
- CircuitSpread (decor.tsx, all code): traces fan out from the photo
  ring to both edges — chips, resistor zigzags, solder pads, round
  nodes, fan traces above/below the ring, tick-marked double ring.
  Animation inside the pattern: current pulses flow along every trace
  (trace-pulse), nodes pulse, a dashed arc spins around the ring
  (18s). Slightly changed from the reference on purpose: the two sides
  are mirrored but not identical (different jogs, one extra short bus,
  chips at different heights, hex-dot cluster right / dot triangle
  left), and the ring spins.
- Removed to match the reference: fact cards, robot chips row, meta
  line ("Currently Exploring…"), scroll cue, announcement pill, and
  the glitch slideshow — the ring now holds one photo (hero-1). The
  project dialog still opens from the Projects cards. HeroSlideshow.tsx
  stays in the repo unused.
- Mobile: the pattern container is 720px wide inside an overflow-hidden
  wrapper, so the ring + photo stay centred and the outer traces crop
  (photo 180px on a 390px screen).

## V7 — hero ring slideshow + thicker glowing pattern (2026-11-29)

User order: 3 photos in the middle ring, one at a time, changing every
5s with a Spider-Verse glitch on the image AND the round container
together; gentle float on the container normally; pattern slightly
thicker + glow; the moving dots in the pattern shown clearly.

- RingSlideshow (inside Hero.tsx): his 3 photos (verified identical
  to the existing public/hero/hero-1..3.jpg — same md5, no upload
  needed), 5s interval, no cross-dissolve. Reuses the V3 glitch CSS
  (.glitching / .glitch-target / ghosts / .hero-slide): shake, slices,
  hue/contrast shifts + RGB-split ghosts, image swaps at 230ms into
  the 580ms glitch. The .glitching class sits on the ring's outer div
  so the whole round container tears together with the photo; the
  float (anim-hero-float, 7s) is on a separate middle wrapper, so the
  two transforms never fight. Pauses on hover and off-viewport;
  reduced motion = instant swap, no auto-advance, no glitch.
- Pattern (CircuitSpread): traces +0.5 stroke (3→3.5, 2.5→3, 3.5→4),
  ring 5→6, chips/resistors/pads/fan traces +0.5. Glow: .circuit-glow
  drop-shadows (cyan 10px + royal 3px) on the whole pattern SVG.
  Moving dots: pulse stroke 1.8→2.6, dash 0.5/22 → 4/18 (bigger
  dots), opacity 1, trace-flow keyframes re-based to the 22px period.
- HeroSlideshow.tsx (V3, big standalone frame) stays in the repo
  unused — the V7 ring is a slimmer inline version built for the V6
  layout.

## V8 — ring is the photo's border + blue/navy/black glitch (2026-11-29)

User order: the ring in the middle of the pattern and the round image
were separate — make the ring the image's BORDER, floating with the
image, while the side tech designs stay separate as before (only the
ring merges); restyle the glitch to his video/image reference, in blue
+ navy blue + black; make the image + container + border slightly
bigger than before.

- PhotoRing (decor.tsx): the ring moved out of CircuitSpread into its
  own component around the photo (same geometry, 360 box centred on
  the photo — main ring on the photo edge, spinning dashed arc,
  ticks, pulsing nodes). It sits inside the float + glitch wrappers,
  so it floats and glitches WITH the image. The white border on the
  photo circle is gone — the ring IS the border. CircuitSpread keeps
  only the side traces (unchanged); the traces' inner ends tuck under
  the bigger ring, so they still read as connected.
- Glitch restyled from his 3s glitch video + glitch image (dark navy
  bg, horizontal streak bars, block displacement, RGB fringe, black
  flashes) — recolored to blue / navy / black only: heavier jitter
  (±13px, skew ±4deg, blue-tint + black-flash filter steps), ghosts
  recolored (blue hue-rotate 180deg, navy hue-rotate 210deg +
  brightness 0.5, offsets ±14px), 5 streak bars across the photo +
  3 bars shooting past the ring, navy scanlines overlay — all visible
  only during the 0.58s glitch.
- Size: ring + photo 25% → 28% of the pattern width (desktop photo
  ~278px → ~310px, mobile ~170px → ~200px).

## V9 SAMPLE — Particle Hero redesign direction (2026-11-29, LOCAL ONLY, not pushed)

User order: rebuild the whole site with animation templates from
21st.dev / threeui.com / tasteskill.dev / gsap.com — more unique and
better, components beautiful + animated; direction left to Muse
("tumi decide koro"). No accounts created (owner-only); GSAP 3.15.1
installed (100% free); Taste Skill cloned to
~/workspace/taste-skill-tmp; 21st.dev + threeui.com explored by the
browser (top picks: Cymatic Particle Hero, Circuit Board, Lamp,
Particle Title, Decrypt Text, Hero Parallax, Aurora Background, Blur
Fade; ThreeUI: Semantic Bloom, CRT Terminal, Constellation Field).
Taste Skill applied (its rules: one effect in the hero, no copied
reference code — effects rebuilt in our own code, reduced motion
rests, no tilt/parallax-on-text/scroll-fade-ins).

DECISION: Particle Hero direction. V8 hero core stays (ring slideshow
+ glitch + rotator + circuit pattern + his 3 photos). Sample adds:
- Aurora wash (blue/cyan blobs, CSS drift) behind the hero.
- ConstellationField canvas (drifting connected dots, pointer-repel,
  pauses off-view/hidden tab, static frame under reduced motion).
- DecryptWord in the rotating pill (letters scramble, then lock).
- GSAP draws the 10 circuit traces in once on load (dashoffset,
  stagger 0.06, 1.5s); reduced motion renders them whole.
Full rebuild (after his yes on the sample): Blur Fade-style GSAP
section entrances, Hero Parallax for Projects, Decrypt headings,
Sonar Grid accent, Lamp navy band where it fits.

## V16 — Experience removed + Skills as the hexagon infographic (2026-11-29)

User orders 2026-11-29 ~12:45 and ~12:47: remove the Experience
section; redesign Skills completely like the new "Infographic Slide"
image (unique, cool, animation, our content + colours, hover grows the
hovered node); and add more of the site's robotics/mechanism design
properly, with no layout overlapping another and everything staying
where it is, with cool unique animation.
- **Experience REMOVED:** `<Experience />` is out of page.tsx, the
  "Experience" link is out of NAV_LINKS and the Navbar observer, and
  the hero ("Explore My Journey" → "Explore My Skills") and
  Achievements ("See My Journey" → "See My Skills") buttons now point
  to #skills. Experience.tsx stays in the repo unused (like About.tsx;
  no delete tool in the MCP list). Nothing else moved.
- **Skills (hexagon clone, code, never pasted):** six nodes in a
  squashed pointy-top hexagon around a centre panel, on white — the
  same six CARDS (title, text, level) and each node's own deep-blue
  card colour; the image's black circles are NOT used. The centre
  panel shows the active skill's icon + title + level + text; hovering
  (or tapping) a node switches it with a soft fade. Hover: the node
  grows to 125% with a white ring + deep shadow, its label title takes
  the node's colour; the active node keeps a cyan ring. On phones the
  hexagon becomes a stacked list (same content).
- **Mechanism, added properly:** spoke traces from the centre to each
  node, the hexagon edges draw themselves in on scroll (1.4s), a small
  cyan dot orbits the hexagon forever (14s SMIL), and faint
  circuit-corner artwork in the section corners (desktop only,
  opacity 0.08, in empty space). All measured to clear each other —
  nodes, centre panel and labels never overlap; the hero circuit spread
  and every other section stay exactly where they were.
- **Animation notes:** edge draw + centre swap + orbit are in
  globals.css (.hex-edge, .skill-center-swap, .orbit-dot) with
  reduced-motion rules (edges fully drawn, orbit hidden). Headless
  Chrome cannot exercise hover, so the hover grow is proven by the
  rules in the built CSS and the user checks it on his laptop.
- **Node-position bug (found + fixed in verification):** the six nodes
  were first wrapped in <Reveal>, but GSAP's inline transform replaces
  Tailwind's translate — after settling the wrapper measured
  matrix(1,0,0,1,-36,0), so every node sat 36px too low and the top
  node overlapped the centre panel by 2px. Fixed: the outer div only
  positions (never animated); the pop-in is a plain CSS keyframe
  (.skill-node-pop) on an inner div driven by the same inView flag.

## V17 — Hero mechanism rebuilt (JARVIS-style, not a copy) + system-error glitch (2026-11-29)

User orders 2026-11-29 ~13:17 and ~13:18: the hero's robotic
mechanism design (the circuit spread on both sides of the photo and
inside the hero) should stay the same TYPE of structure but get more
detailed, better and more unique — better animation, better structure,
more kinds of things inside it, inspired by the JARVIS AI animation in
Marvel comics/movies (never a same-to-same copy); the rings should
rotate, and the side elements that don't rotate should get good
animation of their own. And the glitch should get better in the same
theme/style — like a system error: sudden, with shaking, and the
mechanism design itself should shake/move a little too, with the
effect on it.
- **PhotoRing — dial rings that rotate:** the r=166 dashed ring now
  spins slowly (46s), a new dotted r=172 ring counter-rotates (60s)
  with two nodes orbiting on it, and a thin r=178 boundary ring frames
  them. The existing r=158 spinning dashed arc (18s), the 24 ticks,
  the main gradient ring and the 4 pulsing nodes are unchanged.
- **CircuitSpread — detail pack, all in the side zones (x < 445 or
  x > 755), clear of the centre photo ring:** two gears (slow,
  opposite directions, via GearShape), two extra chips, two capacitors
  (plates straddle the bus, white gap breaks the line), one diode,
  four vias (donut circles), two ground symbols, two blinking status
  LEDs (hard 50/50 blink, staggered), three signal dots travelling
  along the buses (SMIL animateMotion, 7s/9s/11s, begin 2.5s so they
  start after the trace draw-in), one extra resistor, and mirrored
  clusters (hex-dot cluster left, dot triangle right).
- **System-error glitch:** the glitch state now lives in Hero —
  RingSlideshow reports each glitch and Hero passes it to the
  CircuitSpread, which jolts for the same 580ms (spread-jolt: ±4px
  translate + ±0.4° rotation around the spread centre + opacity
  flicker). A cyan error flash fires on the photo at the glitch's
  start (glitch-flash, screen blend, 0.55 → 0 in the first 15%). The
  photo still swaps mid-glitch at 230ms and the 5s interval is
  unchanged. Reduced motion: no glitch, no jolt, no blink, signal dots
  hidden (SMIL ignores `animation: none`, so they get display: none).

## V18 — Hero photos replaced with the new blue-white portraits, cropped close (2026-11-29)

User order 2026-11-29 ~13:48: show the three new images he sent
(workspace/user/files/72244_3_o2pm.webp, 72243_4_b2gc.webp,
72245_5_5knk.webp — the blue-and-white versions from the parallel
edit, white background, face unchanged) in the hero instead of the
three old ones, done properly so the face is clearly visible and not
far away.
- **The files are JPEGs, not WebP** (`file` reports JFIF) despite the
  .webp names, so the crops are saved as .jpg. New filenames
  (hero-1b/2b/3b.jpg, not overwriting hero-1/2/3.jpg) so the live
  image optimizer cannot serve a stale cached copy of the old photos.
- **Crops (PIL, 1100×1100 squares, quality 92):** head-and-shoulders,
  centred on the face with ~100px white margin above the head — the
  face is ~27% of the frame height (about 88px in the 323px hero
  circle, up from ~50px), head intact, shoulders and suit in frame.
  72244 (front three-quarter) → hero-1b, 72243 (profile) → hero-2b,
  72245 (front, arms crossed) → hero-3b, in the order he sent them.
  Nothing else about the photos was changed (no recolour, no face
  edit). The old hero-1/2/3.jpg stay in the repo unused.
- **HERO_IMAGES** in src/data/site.ts points at the new files; the
  alts no longer claim a championship venue (the new photos are on
  plain white). Uploaded to GitHub via the web UI (binaries cannot go
  through push_files); the code change went through the snapshot push.
- **One opening animation, merged (same order, 2026-11-29 ~13:51):**
  the site used to open twice — the hero (headline, spread, intro)
  arrived with GSAP Reveals, then the circuit traces drew themselves
  a second time 2.5s later, because after the V15 preloader removal
  nothing dispatches `robayet:ready` any more and the draw only ever
  ran on its 2.5s fallback. Now the trace draw (the animation he
  liked best — 1.5s, power2.inOut, stagger 0.06, delay 0.15,
  unchanged) starts right on load as THE entrance, the dead
  `robayet:ready` listener + fallback are gone, and the spread's
  separate scale-in Reveal is removed — the ring + photo simply
  render while the traces draw across them. Headline + intro Reveals
  stay (same first wave). All normal effects untouched: rings/gears/
  dots/LEDs keep spinning, travelling and blinking, the glitch +
  jolt + flash keep firing every 5s, float/aurora/word-rotator/shine
  unchanged.
  NEVER put a Reveal (or any transform animation) on an element that
  also carries a Tailwind translate class.

## V19 — Hero boot with no flash + ring glitches in, smooth word stretch, Skills dot auto-shows (2026-11-29)

User order 2026-11-29 ~14:11, four things:
- **Hero opening, no flash:** the V18 merge was right, but for a
  split second at load the traces were FULLY drawn, then vanished
  and drew again — the SSR HTML renders them whole before the effect
  runs. Now nothing is there at first: the mechanism starts hidden
  before first paint (CSS `.hero-boot` on the spread container, under
  `prefers-reduced-motion: no-preference` — the spread svg is opacity
  0, the traces are dash-hidden via `pathLength={1}` on the ten bus
  paths + the boot rule, the photo ring is opacity 0), then the
  designs appear one by one: the traces draw (0.7s each, 0.05s
  stagger, ~1.25s total — fast but smooth) while the spread fades in
  with them. The draw tween keeps its inline dash styles (NO
  clearProps) or the boot rule would re-hide the traces after the
  draw. The photo ring glitches in at ~0.9s (RingSlideshow's own
  entrance effect — same glitch as a photo change: ghosts + flash +
  mechanism jolt, but the photo does NOT advance, it stays on index
  0) when the design is nearly complete.
- **Headline word rotator, no jerk:** the pill used to remount per
  word (key change), so its width jumped instantly from
  Possibilities to Ideas. Now the pill stays mounted and its width
  animates smoothly from the old word's width to the new word's
  width (FLIP in Hero.tsx: measure natural, pin old, GSAP tween
  0.5s power2.inOut, then clear the inline width) — it stays
  centred where it is and only stretches or shrinks to fit the word.
  The text inside swaps with a gentle fade + rise (`.word-swap`).
  The old `.word-roll` remount is unused now (kept for the record).
- **Skills: the orbiting dot drives the centre panel:** the dot used
  to be SMIL (no position reporting). It now travels the hexagon on
  a rAF loop (14s, same pace) and the panel auto-shows whichever
  skill the dot is nearest — the details follow the dot around.
  Hover / tap still switches manually and pauses the auto-advance
  for 6s so the chosen skill can be read; then the dot takes over
  again. Reduced motion / phones: no orbit, manual only.
- **Skills background, more mechanism:** a slow gear cluster
  top-right and a panning circuit board bottom-left, very faint
  (0.06 / 0.05), desktop only, behind the content; the two
  CircuitCorners stay.
- Reduced motion: the boot hiding, the ring entrance glitch, the
  width tween and the orbit all skip — everything renders whole and
  the panel is manual-only.

## V20 — Hero animation back + visibly drawing, hero design more unique, Skills background more variety (2026-11-29)

User order 2026-11-29 ~14:51, on a voice call: the V19 change took
the animation OUT of the hero — the current one has no animation in
it at all. Bring back the OLD animation, keep the no-flash rule
(hidden first, then animate in; never visible → disappear → return);
the hero section stays as it is; the Skills background gets MORE
mechanism-type designs, many types, NOT same-to-same as the hero,
light/subtle bits; and the hero DESIGN (not the animation) is to be
made more unique and better, in detail. Take as much time as needed,
no rush, but do it well.
- **Hero entrance, old animation back — visibly drawing:** the V19
  draw read as a plain fade-in, not a drawing: the 0.6s svg fade
  masked it and the 0.05s stagger made all ten traces draw almost
  together. The no-flash boot itself is UNCHANGED (CSS `.hero-boot`
  hiding + `pathLength={1}` + no clearProps, same single draw, never
  redraws) — only the timing changed: the svg now fades in FAST
  (0.25s) so it is fully visible before the drawing starts, and the
  traces draw SLOWER with a real stagger (0.75s each, 0.1s stagger,
  first trace starts ~0.3s, last done ~1.95s) — each trace is seen
  drawing in turn, a visible cascade. The ring glitches in at
  ~1.65s (was 0.9s) when the design is nearly complete, same glitch
  as a photo change, photo does NOT advance. Measured locally: the
  ten traces start 919ms apart (first 2084ms, last 3003ms after
  document start), all done by 3581ms, no redraw after done.
- **Continuous animation, all running (measured, not eyeballed):**
  the dial rings rotate, all four spread gears spin, the three
  signal dots travel (38px in 700ms), both LEDs blink in opposite
  phases (8/8 samples opposite, both values seen for both), the two
  dial needles sweep, and the glitch + mechanism jolt fire every 5s
  with the photo swapping mid-glitch (3 episodes in 12s, photo
  cycling hero-2b → 3b → 1b, jolt class present in every glitch).
  The word rotator still shows all three words with the smooth
  stretch.
- **Hero design, more unique (adds to the V17 pack, nothing
  removed):** two dial readouts with sweeping needles (SYS
  top-left, PWR top-right, out of phase); a meshing mini gear
  cluster bottom-left (two small gears, opposite spins); four hex
  bolts / panel screws in the board corners; data ribbons (three
  parallel traces) on both sides; mono bus labels (DATA·BUS left,
  PWR·5V right); one more chip straddling the left y=210 bus; a
  cable connector (J3) with pins bottom-right. All in the side
  zones (x < 445 or x > 755), clear of the photo ring — verified
  in screenshots, no overlaps.
- **Skills background, more variety (adds to the V19 pair, the
  corners stay):** a single counter-rotating gear mid-left, a cyan
  dot grid mid-right, a small gear mid-right lower down, and a new
  `TraceStrip` component (three jogged traces + vias + end dots)
  centred below the diagram. All very faint (0.05–0.07, dots
  wrapper 0.35 over a faint pattern), desktop only, behind the
  content — measured no overlap with the heading, the centre
  panel, any node or any label; labels stay readable.
- Reduced motion: the new dial-needle sweep is in the `animation:
  none` list with the rest; the boot hiding, ring entrance glitch
  and orbit still skip.

## V22 — Phone fixes: animation you can actually see, nothing on top of anything, decor stays put, rotator background first (2026-11-29)

User order 2026-11-29 ~18:38, in chat, very angry — V21 made it
WORSE: the structure is worse than before, one thing sits on top
of another, and the animation still isn't fixed at all; fix it and
build it properly. Then a second message: many layouts are wrong —
the mechanism-type designs in other places move from their place
when you scroll, fix that, and fix the other UI/layout bugs; and
the hero heading, when the word gets bigger or smaller, the text
stays at the old size for a while — the BACKGROUND size should
change first — and on a phone, when it gets bigger it must not
drop down below.
- **The animation is visible now.** The draw started on mount +
  0.15s with a 0.06 stagger, so all ten traces drew almost
  together while the page was still loading — by the time he
  looked, the lines were already there (the device-browser check
  on his phone showed complete lines at load and identical lines
  after 3s). Now it waits 1s until the hero has settled, then
  draws one by one, slowly (1.6s each, 0.2s stagger — last done
  ~4.4s), each line visibly growing from behind the image outward.
  Same no-flash boot (CSS `.hero-boot` + `pathLength={1}`, no
  clearProps), same old spread-from-the-centre geometry.
- **Nothing sits on top of anything any more.** (a) The buses
  started at M445/M755, INSIDE the photo ring's r=158/166/172
  arcs, so every bus cut across the ring — now they start at the
  ring frame (M422/M778, r=178) and only touch it; the short bus
  (755→778), the fan traces (they left from on top of the spinning
  arc, r=158 → now from the frame, y=39/381) and the signal-dot
  paths (445/755→422/778) moved with them. (b) The nav pill's
  see-through liquid-glass background let the hero photo show
  through it while scrolling (the device-browser check caught the
  pill splitting the photo with the dark suit faintly visible
  behind "ROBAYET HOSSAIN") — now the pill background is solid
  white; shape, border, shadow and sheen are untouched.
- **The decor stays put while scrolling.** The mechanism art in
  Projects (2× GearCluster), Education (CircuitCorner), Contact
  (CircuitRing) and Achievements (CircuitRing) was wrapped in
  `<Parallax>` (speed 0.06–0.08), which translated it vertically
  with the scroll — the "scroll korle nijer jaga theke shore jay".
  The wrappers are gone (plain absolute divs, same classes); the
  artwork is identical, it just doesn't drift any more. The
  `Parallax` component stays in decor.tsx unused.
- **Rotator: background first, then text.** Before (V19), the text
  swapped first and the pill stretched after (0.5s FLIP), so a long
  word sat in a short pill — and on a phone the pill dropped below
  "Building" (measured at 390px: "Building" 142px + "Possibilities."
  pill 252px = 402px in a 350px column). Now the old text fades
  out (0.15s), the pill tweens to the NEW word's width measured in
  a hidden twin (same font + padding), and only then do the new
  text and the pill colour swap in. And the mobile headline is
  30px (was 36px) with tighter pill padding (px-3, sm:px-4), so
  the longest word fits on one line beside "Building" (~327px) —
  it never drops below. Desktop sizes are untouched.
- **Mobile hero gaps tightened.** The phone check showed a big
  dead white stretch between the photo and the "Meet Robayet"
  intro: the spread gap is 40px on phones (was 64px) and the intro
  gap is 64px (was 138px). Desktop keeps 96px / 138px.
- **Signal dots** now start at 5s (after the draw finishes ~4.4s)
  instead of 2.5s, so no dot floats over an undrawn bus.
- **Words stopped running together.** The phone check also caught
  headings reading as one word — "YourRobotics", "thatpower",
  "mostsuccessful", "©2026Robayet". Measured: Archivo's space
  glyph is narrow and `tracking-tight` eats into it, so the gaps
  were 2–3px in the hero h2 and 6–8px in the 48px section
  headings. `word-spacing: 0.12em` on h1/h2/h3/footer restores
  clear gaps between words without loosening the tight
  letterforms. (The hero photo alts were checked too — they are
  already one per pose: front three-quarter, profile, arms
  crossed; only the active slide exposes its alt, which is
  correct.)
- Skills is UNCHANGED in V22 (its decor was never in Parallax).

## V21 — OLD animation back for real + hero design changed to a "blueprint" look (2026-11-29)

User order 2026-11-29 ~15:14, in chat, angry — V20 still got it
wrong: how many times must he say it, bring back the animation that
was there BEFORE. The old one: the design starts faint, then the
lines slowly spread out to both sides from behind the image (the
middle) — and the design stays as it was. The image must be there
from the very first frame — NOT blurred in later, NOT glitched in
later (the normal 5s glitch stays, it just must not be how the
photo ARRIVES). And "make the design better" did NOT mean add more
and more structure — change the design a bit, make it a different
kind, more unique. He also said: actually go and look at Pinterest
and see, there are good designs there.
- **Old animation, restored exactly:** the bus paths start at the
  ring (M445/M755) and end at the outer edges (L40/L1160), so the
  draw (dashoffset len → 0) grows each line FROM behind the image
  outward to both sides — that IS the old animation, and his
  memory of it was right. Restored with the V17 parameters (1.5s,
  stagger 0.06, delay 0.15) and NO svg fade (the V19/V20 fades
  masked the drawing). At first only short stubs near the ring are
  visible, so the design looks faint, then it fills in — "halka
  halka, pore aste aste choriye jay". The no-flash fix stays: only
  the traces are dash-hidden before first paint (CSS `.hero-boot`
  + `pathLength={1}` + no clearProps), so the draw runs once and
  never redraws. The svg is visible from frame 1 (the V19/V20
  opacity-0 rule is deleted), the details are visible from frame 1
  as in V17, and the photo + ring are present from the very first
  frame — the V19 ring glitch-in entrance is DELETED (the normal
  5s glitch + photo swap are untouched).
- **Design changed, not added to:** the V20 additions are REMOVED
  (DialReadout + HexBolt components deleted, dials, mini gear
  cluster, hex bolts, data ribbons, bus labels, extra chip, J3
  connector gone; the dial-needle CSS is gone too). The look
  changes by RESTYLING what is already here — a thin "blueprint /
  schematic" direction, rebuilt in code from web references (see
  below), never pasted in: traces 3–4px → 1.8px uniform; the heavy
  double glow → one soft shadow; bus end nodes are now HOLLOW
  rings (white fill + tone stroke + tiny solid centre) instead of
  big solid dots; chips are outline-only (no white fill, thinner
  pins); the photo ring's dense dashed/dotted dial rings are now
  SEGMENTED ARCS with gaps (dasharray "170 90" / "120 150") that
  spin the same way, with the two orbit nodes kept; fan traces and
  the short extra bus thinned to match. Same layout, same V17 pack
  (gears, chips, capacitors, diode, vias, grounds, LEDs, signal
  dots, resistor, clusters), same colours, same motion — a
  different look, not more stuff.
- **References actually looked at (inspiration only, in
  `~/workspace/robayet-verify/v21-refs/`, never copied into the
  site):** Vecteezy minimal circuit-board pattern on white (thin
  light-blue traces, 45° jogs, hollow circles + solid dots, no
  glow — the blueprint language); SYNOVA's Instagram circuit
  graphic (three parallel thin traces, sharp diagonal bend, hollow
  endpoints, on white); Axon's AI control dashboard (central
  circle framed by segmented arcs + tick marks — the ring motif);
  Devault's Prism Orchestrator design tokens (pristine white, 2–3
  hues max, thin refined lines, restraint); the VibeCurb Awwwards
  hero pipeline (single focal point, extreme whitespace, tight
  palette). What came from them: thin traces, hollow endpoints,
  outline chips, segmented-arc rings, lighter glow. What stayed
  ours: the spreading layout, the V17 pack, the colours, the
  glitch, the photos.
- Skills is UNCHANGED in V21 (the user did not mention it this
  time; the V20 background stays).

## V15 — Experience as the infographic cards + intro preloader removed (2026-11-29)

User orders 2026-11-29 ~12:24 and ~12:25: the V14 checklist also did
not look good — rebuild Experience like the new infographic image
("Infographic Template Design"), with proper hover animation on the
contents; and remove the intro animation ("Robayet robotics
portfolio") so the website shows directly.
- **Experience (infographic clone, code, never pasted):** four cards in
  one row (2 on tablet, 1 on phone). Each card is white with a coloured
  panel behind it, offset up-right so it peeks at the top, the right
  side and the bottom-right corner; inside, a line icon at the top, the
  step title in uppercase, small centred text, and a coloured circle
  with the number at the bottom. Colours are the image's own four —
  blue #4A6CF7, teal #1FA8B5, purple #8B5CF6, pink #EC4899 — not the
  blue-only palette, because the design is the image's. Same four CV
  steps, same texts; headline centred on top, one line; plain white
  background; avatar sign-off stays below. The V14 checklist pill
  cards, dotted connectors and left/right entrance are gone.
- **Hover (proper):** card lifts (-translate-y-2) with a deeper shadow,
  the backing slides further out (-top-4 / -right-4), the icon grows
  125% + tilts -6° and takes the card's colour, the number circle grows
  110%, the title takes the card's colour — all 500ms
  cubic-bezier(0.22,1,0.36,1). Headless Chrome cannot exercise hover
  (hover:hover = false), so it is proven by the rules in the built CSS
  and the user checks it on his laptop.
- **Intro preloader REMOVED:** `<Preloader />` is out of layout.tsx —
  the site shows directly on load, no navy curtain, no "ROBAYET"
  letters. The hero's circuit-trace draw already had a 2.5s fallback
  if `robayet:ready` never fires, so nothing hangs. Preloader.tsx stays
  in the repo unused (no delete tool in the MCP list; web-UI delete if
  wanted).

## V14 — Experience as the checklist clone + bigger hero gap (2026-11-29)

User order 2026-11-29 ~12:05, in Bengali: the V13 hexagon output did
not look good ("design nai") — rebuild Experience like the new
checklist image he sent ("Steps to create a checklist"), and increase
the vertical gap between the hero headline and the hero image.
- **Experience (checklist clone, code, never pasted):** plain white
  background, NO effect, NO RH monogram above the headline. The
  headline stays centred on top exactly as it was ("How I grew from a
  member to a leader.", one line). The four steps are pill cards
  (rounded-[40px], soft shadow, hover lift) with a coloured number cap
  on alternating ends — odd steps number RIGHT (01 cyan, 03 teal
  #0E7490), even steps number LEFT (02 royal, 04 navy) — the icon on
  the opposite side from the number (Users, Megaphone, Trophy, Crown),
  dotted connector segments between the cards alternating sides, and a
  smooth left/right entrance on scroll (Reveal from="left"/"right",
  0.9s power3.out). Same four CV steps, same texts. The V13 hexagon
  tile + corner clusters, the V12 dashed curve and pins are gone; the
  avatar sign-off stays. The .hex-pattern rule is removed from
  globals.css.
- **Hero gap:** the circuit spread now sits mt-16 / lg:mt-24 below the
  H1 (was mt-10 / lg:mt-12) — +24px mobile, +48px desktop.

## V13 — TechStrip marquee + hexagon Experience bg + smaller hero + liquid header (2026-11-29)

User order 2026-11-29 ~11:55, four changes at once:
- **TechStrip marquee:** the five tools (Arduino, ESP32, Python, HTML,
  Prompt Engineering) now slide in ONE line, right to left,
  continuously — the track holds two identical copies so the -50%
  loop is seamless (32s linear infinite), edges fade with a mask, wide
  gaps (mx-10, lg:mx-16) between items. The heading "Technologies I
  work with" now sits CENTRED above the line. The old static wrapped
  row (heading on the left) is gone. Reduced motion stops the slide.
- **Experience background:** the V12 lined paper is gone — the section
  now has a robotics/mechanism HEXAGON background from the user's blue
  hexagon image, drawn in code (the image never entered the repo): a
  repeating SVG tile (.hex-pattern, 420×340: blue hex outlines,
  light-blue filled hexagons, small dots) plus denser hexagon clusters
  at the top-right and bottom-left corners, like the reference. The
  pinned cards, headline and dashed curve are untouched.
- **Hero headings smaller:** H1 44/60/84px → 36/48/68px; the mini
  "Meet Robayet" h2 15/20/24px → 13/18/20px (still one line).
- **Liquid header:** the oval pill is now liquid glass
  (.liquid-header): watery white/cyan gradient, blur(18px)
  saturate(1.5), glassy top highlight, and a slow light sheen drifting
  across it (7s ease-in-out, ::before layer, reduced-motion off).
  Scrolling deepens the shadow (.is-scrolled). Every header hover now
  eases over 500ms (cubic-bezier(0.22,1,0.36,1)) — links, logo,
  Let's Connect, hamburger, mobile links — with a gentle 1.04 scale on
  the desktop links.

## V12 — Experience as the skale pinned-notes clone (2026-11-29)

User order 2026-11-29 ~11:34, with his reference image (skale, "How to
Build Trust on Your Website", 5 pinned notes on lined paper): rebuild the
whole Experience section same-to-same as the image, content + heading +
colours ours, as perfect a clone as possible, take the time it needs.
- Recreated IN CODE, never pasted: the uploaded JPG stays out of the
  repo (V3 rule — references are recreated, not pasted). Lined paper via
  `.paper-lines` (globals.css, repeating-linear-gradient, 30px rules).
  Cards are divs, pins are radial-gradient CSS circles, the dashed curve
  is an SVG path.
- Header: RH monogram in the reference's logo slot, headline "How I grew
  from a member to a leader." CENTRED on ONE line (27px mobile → 40px lg
  → 46px xl, lg:whitespace-nowrap), navy + royal span kept; the sub
  ("Four steps...") kept, centred. The "My Journey" eyebrow pill is
  gone — the image has none.
- The 4 steps (same CV facts, same texts): pinned white cards
  (320px, alternating -2°/+2.5° tilts, hover lifts + straightens) with a
  glossy pushpin on top and a pastel inner panel holding a handwritten
  (Caveat) number, bold title and small text. Reference tints/pins
  mapped to OUR palette: royal tint + royal pin (01, 04), cyan tint +
  cyan pin (02), navy tint + navy pin (03).
- Zigzag (desktop): absolute positions in a max-w-6xl, 880px-tall stage
  — 01 left, 02 right, 03 left, 04 right — joined by a dashed SVG curve
  (grey, dasharray 7 9) behind the cards. Mobile: cards stack centred
  with a vertical dashed line down the middle behind them.
- Bottom sign-off (the image's avatar + caption): Robayet's own photo
  (hero-1.jpg, already in the repo) in a 64px circle + "Your robotics
  partner." ("robotics partner." in royal). The old "Ready for the next
  challenge!" note is gone — the avatar sign-off replaces it.
- Gone with the old design: the 4-column grid, the DashedPath import
  (it never drew; the export stays in decor.tsx, unused), the step
  icons (the image's cards have none).

## V11 — hero cleanup + About removed + oval header (2026-11-29)

User order 2026-11-29 ~11:01, in his own words: remove the hero's moving
dots (and their hover movement) and nothing else; the hero's transition
must KEEP running even while hovering; shine the intro text periodically;
add the small "Meet Robayet" heading + signature into the hero; +90px
gap; delete the About section; make the header oval with hover effects.
- Hero: ConstellationField REMOVED (import + usage gone; the file stays,
  unused — like DecryptHeading/DecryptWord before deletion). Aurora wash,
  circuit traces, ring slideshow, glitch, rotator and pointer parallax
  all stay. The slideshow NO LONGER pauses on hover — `paused` state and
  the mouseenter/mouseleave handlers are deleted; it still pauses
  off-viewport and under reduced motion.
- Intro block (below the pattern): mini h2 "Meet Robayet: Your Robotics
  Partner." — same spans as the old About h2 (navy + royal), but
  text-[15px] on mobile → text-2xl on desktop with whitespace-nowrap so
  it stays on ONE line; centred. Intro paragraph has `.hero-intro-shine`
  (globals.css): a white/cyan band sweeps across the text every 6s
  (1.5s sweep, 4.5s rest) via background-position on a
  background-clip:text gradient whose base is the same slate (#66758a) —
  no layout change possible (no size/position properties animate).
  Disabled under reduced motion. Buttons unchanged except "Explore My
  Journey" now points to #experience (About is gone). The "- Robayet"
  signature (font-hand, copied from About) sits centred below the
  buttons. Whole intro block moved from mt-12 (48px) to mt-[138px]
  (+90px gap from the pattern).
- About section REMOVED from page.tsx; About link removed from
  NAV_LINKS and from the Navbar's active-section observer. About.tsx
  and ParticlePhoto.tsx are now unused files (kept in the repo).
- Navbar is now a floating oval pill: the navy announcement strip stays
  full-width; below it a centred `rounded-full` glass pill (max 1120px,
  60px tall, ring + shadow that deepens on scroll). Desktop links hover
  as pills (bg-royal/10) instead of the old underline; the logo mark
  scales on hover; the mobile menu is a rounded-[24px] floating card.
  Also fixed: the "Let's Connect" arrow's group-hover never fired
  (the anchor was missing the `group` class).
- Header total height is now 32 + 8 + 60 = 100px, so the hero's
  pt-[104px] still clears it.

## V10 — the reel rebuild (LIVE since 2026-11-29 ~09:50, commit 79b40f5e)

User order 2026-11-29 ~04:45: watch his Instagram reel (kevin.snippet,
"Top 3 UI Libraries to create Premium Animated Websites") and rebuild the
site with those libraries; the decrypt headings are REJECTED (he did not
like the many-texts-then-final-text animation) — all decrypt removed, and
the whole look/system may change.

The reel's three libraries (no URLs in the video — links only by DM):
- **AnimmasterLib** (animmasterlib.dev) — 300 PRO components (66 scroll,
  26 hero, 20 mouse, 18 WebGL). PAID $4.99 PRO / $8 Premium one-time, no
  free tier, delivered as a Google Drive folder. NOT bought (needs the
  user's payment) — its scroll/mouse/WebGL patterns are rebuilt in our
  own GSAP/WebGL code instead.
- **SkiperUI** (skiper-ui.com) — 106+ shadcn-registry components, free set
  + Premium $129 / Exclusive $549 one-time. Free use needs attribution.
  Not installed in V10 — Vengeance UI covered the rebuild; Skiper stays
  as the next source if a specific uncommon component is wanted.
- **VengenceUI** (vengenceui.com — no "a" in Vengeance) — FREE, MIT,
  GitHub Ashutoshx7/VengeanceUI, 80 components via shadcn registry JSONs
  (raw.githubusercontent.com/.../public/r/<name>.json). Installed pieces
  (adapted into our own files, navy/royal/cyan theme):
  - Kinetic Text Loader → `Preloader.tsx` ("ROBAYET" + orbiting dot +
    progress line, curtain lifts, fires `robayet:ready`)
  - SmoothScroll (Lenis) → `SmoothScroll.tsx`, wired to GSAP ticker +
    ScrollTrigger; anchor clicks go through Lenis; CSS
    `scroll-behavior: smooth` removed (it fights Lenis)
  - Glow Border Card → `GlowBorderCard.tsx` (ocean conic glow, CSS in
    globals.css: @property --angle + .glow-conic) around Projects cards
  - Expandable Bento Grid → `ExpandableBentoGrid.tsx` (Achievements;
    demo "Visit" link removed, modal keeps points + verification note)
  - Highlight Grid mechanism → fused into Skills cards (gliding colour
    block behind the hovered card, deep-blue palette, parked on card 0)
  - Animated Number → `AnimatedNumber.tsx` + CountUp (StatsStrip's two
    integer stats roll up on scroll; "Top 20" / "4.50" stay plain — the
    roller only handles integers)
  - Interactive Particles (three.js + GSAP) → `ParticlePhoto.tsx`
    (About photo sampled into GPU particles, cursor scatters them;
    lazy-loaded, desktop + no-reduced-motion only, static photo else)
  - Hero: traces now draw after the preloader lifts (`robayet:ready`,
    2.5s fallback) + pointer parallax on the spread (±14/±10px)
- Deps added: framer-motion, lenis, three, @types/three (dev), clsx,
  tailwind-merge. `cn()` in src/lib/utils.ts; use-outside-click hook in
  src/hooks/use-outside-click.ts.
- Dead files: DecryptHeading.tsx + DecryptWord.tsx are unused now —
  delete via GitHub web UI (snapshot-push cannot delete).
- Fixes found in local verification: (1) a React #418 hydration error
  from AnimatedNumber's <div> inside StatsStrip's <p> (invalid HTML —
  the parser restructures it) — the value wrapper is a <div> now;
  (2) the bento modal was trapped below the fold because a <Reveal>
  ancestor (GSAP inline transform + `will-change: transform`) becomes
  the containing block for `position: fixed` — the grid is NOT wrapped
  in Reveal anymore; (3) raw scrollIntoView/scrollTo fights Lenis's
  internal target — all in-code scrolling goes through
  src/lib/lenis.ts `scrollToElement()` (SmoothScroll registers the
  instance; Projects' open-project jump uses it).
- Known pre-existing issue (not fixed, out of scope): the Experience
  DashedPath connector line never draws — its CSS needs an ancestor
  .reveal.is-visible and it has none.

## V9 FULL REBUILD — Particle Hero direction (2026-11-29, user said yes
## to the sample ~04:27, LOCAL ONLY until verified + pushed)

User: "Hya, ei direction-e pura site rebuild koro". Everything from the
V9 sample (aurora, ConstellationField, DecryptWord pill, GSAP trace
draw-in) stays; the full rebuild adds:
- Reveal rewritten to GSAP + ScrollTrigger (same API: delay/from).
  The .reveal CSS transition was REMOVED (it would lag GSAP's per-frame
  writes); .is-visible is still added on enter because the stagger-word
  and connector-line CSS hooks key off it. Reduced motion: final state.
- DecryptHeading (new): all 9 section headings (About, Experience,
  Skills, Projects, Achievements, Education, FAQ, Contact, footer CTA)
  decrypt in once on scroll into view; segments keep their royal/cyan
  emphasis spans; real text shows before the animation starts (SEO /
  screen readers). Reduced motion: final text.
- Projects Hero Parallax: the 3 cards drift at different speeds +
  slight scale via ScrollTrigger scrub, md+ only; the parallax div sits
  INSIDE the Reveal wrapper so the enter tween and the scrub never
  write the same element. Reduced motion: skipped.
- SonarGrid (new canvas): dot grid + expanding sonar rings on
  pointer/tap, dots light up as a ring passes — background of the
  Contact section, low-key. Pauses off-view/hidden tab; reduced
  motion = one static grid.
- Lamp (footer CTA): a cyan light cone drops from the top of the navy
  footer onto the "Let's build something" headline (GSAP once, scaleY
  from top); no new section — the footer already had this CTA, the
  Lamp just lights it. The cone uses left/right + mx-auto centring,
  never -translate-x-1/2, so GSAP's scaleY transform can't clash.
- Taste Skill rules kept: effects rebuilt in our own code (no copied
  reference code), one hero effect, reduced motion rests everywhere.
- NOTE (pre-existing, not changed): the Experience DashedPath connector
  line never draws — its CSS needs an ancestor .reveal.is-visible and
  it has none. Out of this rebuild's scope.
