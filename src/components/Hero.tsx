"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import gsap from "gsap";
import { HERO_IMAGES } from "@/data/site";
import { CircuitSpread, PhotoRing, Reveal, StaggerWords } from "./decor";

/** Hero — V11: the V6–V8 core stays (ring slideshow + glitch + rotator
 *  + circuit pattern + his 3 photos) inside the V10 system (preloader,
 *  traces drawn after `robayet:ready`, pointer parallax on the spread).
 *  V18: the preloader is gone, so the trace draw now starts on load as
 *  the single merged opening animation — no second sweep, no separate
 *  spread scale-in.
 *  V21: the OLD animation is back (V17 draw, 1.5s/stagger 0.06/delay
 *  0.15 — traces spread from behind the image out to both sides),
 *  the photo + ring are present from the very first frame (the V19
 *  ring glitch-in and the svg fade are deleted), and the design is
 *  restyled to a thin "blueprint" look (thin traces, hollow-ring
 *  nodes, outline chips, segmented-arc rings — restyled in code
 *  from web references, never pasted in). The V20 additions (dials,
 *  mini gears, hex bolts, ribbons, labels, J3) are removed: the user
 *  asked for the design to CHANGE, not for more structure.
 *  V22: the V21 build was still wrong on his phone, and he said so
 *  plainly — the structure was worse, things sat on top of each
 *  other, and the animation still wasn't fixed. What the phone
 *  check (device browser) + the code showed: (1) the draw started
 *  on mount, so it was over before he looked — now it waits 1s
 *  and draws one by one, slowly (1.6s, stagger 0.2); (2) the
 *  buses started inside the ring's arcs (M445/M755) and cut across
 *  them — now they start at the ring frame (M422/M778); (3) the
 *  see-through nav pill let the photo show through while scrolling
 *  — now its background is solid white; (4) the rotator swapped
 *  the text first and stretched the pill after, so the long word
 *  dropped below "Building" on a phone — now the pill resizes
 *  first and the text swaps after, and the mobile headline is
 *  30px so the longest word fits on one line; (5) the mechanism
 *  decor in Projects / Education / Contact / Achievements drifted
 *  on scroll (Parallax wrappers) — now it stays put; (6) the
 *  mobile hero had a big dead gap between the photo and the intro
 *  — the mobile gaps are tightened (desktop untouched).
 *  V11 changes, per the user: the constellation dots are GONE (he asked
 *  for the moving dots + their hover movement removed, nothing else),
 *  and the slideshow NO LONGER pauses on hover — the glitch transition
 *  keeps running even while the cursor is over the ring. Below the
 *  pattern, the intro block now opens with the small "Meet Robayet"
 *  heading (same text as the old About h2, one line), the intro
 *  paragraph has a periodic shine sweep, and the "- Robayet" signature
 *  sits centred below the buttons. The intro block sits 90px further
 *  from the pattern than before (mt-12 → mt-[138px]).
 *  Decrypt is gone everywhere — the user didn't like it. */
const ROTATE_WORDS = [
  { word: "Possibilities.", pill: "bg-royal text-white shadow-[0_14px_30px_rgba(7,59,189,0.35)]" },
  { word: "Robots.", pill: "bg-cyan-bright text-navy shadow-[0_14px_30px_rgba(22,188,235,0.4)]" },
  { word: "Ideas.", pill: "bg-navy text-white shadow-[0_14px_30px_rgba(7,28,73,0.4)]" },
] as const;

const INTERVAL_MS = 5000; // one photo at a time, change every 5 seconds
const GLITCH_SWAP_MS = 230; // image swaps mid-glitch, when the frame is torn
const GLITCH_TOTAL_MS = 580;

/** The three hero photos in the centre ring. No cross-dissolve: the
 *  whole round container GLITCHES — shake, slices, blue/navy/black
 *  tint flashes, RGB-split ghosts in blue + navy, and horizontal
 *  streak bars shooting across (the user's glitch video/image, in
 *  blue / navy blue / black only) — and the new photo lands
 *  mid-glitch, then the frame settles smooth. The ring IS the photo's
 *  border (PhotoRing): it floats and glitches WITH the image, while
 *  the side traces stay separate. Reuses the V3 glitch CSS
 *  (.glitching / .glitch-target / ghosts / .hero-slide / .glitch-bar
 *  / .glitch-scan). Floats gently in its normal state
 *  (anim-hero-float). Auto-advance pauses when the section leaves
 *  the viewport — but NEVER on hover (V11, user order: the transition
 *  keeps running even while the cursor is over the ring).
 *  Reduced motion: instant swap, no auto-advance, no glitch. */
const INNER_BARS = [
  { top: "12%", h: 3, bg: "#16BCEB", dur: "0.58s" },
  { top: "30%", h: 2, bg: "#073BBD", dur: "0.5s" },
  { top: "48%", h: 4, bg: "#ffffff", dur: "0.66s" },
  { top: "66%", h: 2, bg: "#16BCEB", dur: "0.54s" },
  { top: "84%", h: 3, bg: "#071C49", dur: "0.58s" },
] as const;

/* streak bars shooting past the ring, left and right */
const OUTER_BARS = [
  { top: "18%", h: 3, bg: "#16BCEB", dur: "0.58s" },
  { top: "58%", h: 2, bg: "#073BBD", dur: "0.62s" },
  { top: "82%", h: 4, bg: "#16BCEB", dur: "0.5s" },
] as const;

function RingSlideshow({ onGlitchChange }: { onGlitchChange?: (g: boolean) => void }) {
  const [index, setIndex] = useState(0);
  const [ghostSrc, setGhostSrc] = useState<string | null>(null);
  const [glitching, setGlitching] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const timers = useRef<number[]>([]);

  // V21 — the V19/V20 ring entrance is DELETED: the photo + ring are
  // present from the very first frame (no glitch-in, no fade, no
  // blur — the user said the image must be there from the start).
  // The normal 5s glitch (advance, below) stays exactly as before.

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const advance = useCallback(() => {
    if (glitching) return;
    const next = (indexRef.current + 1) % HERO_IMAGES.length;
    if (reducedMotion) {
      indexRef.current = next;
      setIndex(next);
      return;
    }
    // start the glitch on the outgoing photo
    setGhostSrc(HERO_IMAGES[indexRef.current].src);
    setGlitching(true);
    onGlitchChange?.(true);
    timers.current.push(
      window.setTimeout(() => {
        indexRef.current = next;
        setIndex(next);
      }, GLITCH_SWAP_MS),
      window.setTimeout(() => {
        setGlitching(false);
        setGhostSrc(null);
        onGlitchChange?.(false);
      }, GLITCH_TOTAL_MS),
    );
  }, [glitching, reducedMotion, onGlitchChange]);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const t = window.setInterval(advance, INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [inView, reducedMotion, advance]);

  return (
    <div
      ref={frameRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Md. Robayet Hossain at a robotics championship"
      className={`ring-slideshow absolute top-1/2 left-1/2 aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 ${glitching ? "glitching" : ""}`}
    >
      {/* gentle float in the normal state — ring + photo move together */}
      <div className="anim-hero-float h-full w-full">
        <div className="relative h-full w-full">
          {/* the ring — the photo's border, floats + glitches with it */}
          <PhotoRing className="glitch-target pointer-events-none absolute -inset-[10%] h-[120%] w-[120%]" />
          {/* the round photo — glitches together with the ring */}
          <div className="glitch-target relative h-full w-full overflow-hidden rounded-full shadow-[0_20px_50px_rgba(7,28,73,0.28)]">
            {HERO_IMAGES.map((img, i) => (
              <div
                key={img.src}
                className={`hero-slide absolute inset-0 ${i === index ? "is-active" : ""}`}
                aria-hidden={i !== index}
              >
                <Image
                  src={img.src}
                  alt={i === index ? img.alt : ""}
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                  priority={i === 0}
                />
              </div>
            ))}

            {/* RGB-split ghosts of the outgoing photo, blue + navy only */}
            {ghostSrc && (
              <>
                <div aria-hidden="true" className="glitch-ghost-a pointer-events-none absolute inset-0 mix-blend-screen">
                  <Image
                    src={ghostSrc}
                    alt=""
                    fill
                    sizes="340px"
                    className="object-cover object-top"
                    style={{ filter: "sepia(1) saturate(4) hue-rotate(180deg)" }}
                  />
                </div>
                <div aria-hidden="true" className="glitch-ghost-b pointer-events-none absolute inset-0 mix-blend-screen">
                  <Image
                    src={ghostSrc}
                    alt=""
                    fill
                    sizes="340px"
                    className="object-cover object-top"
                    style={{ filter: "sepia(1) saturate(4) hue-rotate(210deg) brightness(0.5)" }}
                  />
                </div>
              </>
            )}

            {/* scanlines + streak bars across the photo, only mid-glitch */}
            <div aria-hidden="true" className="glitch-scan pointer-events-none absolute inset-0" />
            {/* V17 — sudden error flash at the glitch's start (cyan, screen blend) */}
            <div aria-hidden="true" className="glitch-flash pointer-events-none absolute inset-0" />
            {INNER_BARS.map((b, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="glitch-bar pointer-events-none absolute left-[-10%] w-[120%]"
                style={{ top: b.top, height: b.h, backgroundColor: b.bg, animationDuration: b.dur }}
              />
            ))}
          </div>

          {/* streak bars shooting past the ring, only mid-glitch */}
          {OUTER_BARS.map((b, i) => (
            <div
              key={i}
              aria-hidden="true"
              className="glitch-bar pointer-events-none absolute left-[-22%] w-[144%]"
              style={{ top: b.top, height: b.h, backgroundColor: b.bg, animationDuration: b.dur }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  // V22 — the word actually SHOWN. wordIdx is the target; the pill
  // (background) resizes to the new word FIRST, and only then does
  // displayWord change — so the new text never sits in the old-size
  // pill. The user's order: "age background er size change hobe".
  const [displayWord, setDisplayWord] = useState(0);
  // V17 — the glitch state lives here so the mechanism shakes WITH the
  // photo: RingSlideshow reports each glitch, Hero passes it to the
  // CircuitSpread, which jolts for the same 580ms (system-error shake).
  const [glitching, setGlitching] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Headline word rotator — pauses under reduced motion (static first word).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setWordIdx((i) => (i + 1) % ROTATE_WORDS.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  // V22 — background first, text second: when the word changes, the
  // old text fades out fast, the pill tweens to the NEW word's width
  // (measured in a hidden twin with the same font + padding), and
  // only then do the new text and the pill's colour swap in. Before
  // (V19), the text swapped first and the pill stretched after — so
  // a long word sat in a short pill, and on a phone the pill dropped
  // below "Building". Reduced motion: swap at once, no animation.
  const pillRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const firstRunRef = useRef(true);
  useLayoutEffect(() => {
    if (firstRunRef.current) {
      firstRunRef.current = false;
      return;
    }
    const pill = pillRef.current;
    const measure = measureRef.current;
    if (!pill || !measure) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayWord(wordIdx);
      return;
    }
    measure.textContent = ROTATE_WORDS[wordIdx].word;
    const newW = measure.offsetWidth;
    const oldW = pill.offsetWidth;
    const text = pill.querySelector(".word-swap") as HTMLElement | null;
    const tl = gsap.timeline();
    if (text) tl.to(text, { opacity: 0, duration: 0.15, ease: "power1.out" });
    if (Math.abs(newW - oldW) >= 1) {
      tl.to(pill, { width: newW, duration: 0.45, ease: "power2.inOut" }, "<");
    }
    tl.add(() => {
      setDisplayWord(wordIdx);
      gsap.set(pill, { clearProps: "width" });
    });
    return () => {
      tl.kill();
    };
  }, [wordIdx]);

  // V22 — the draw must be SEEN. Before (V17–V21) it started on
  // mount + 0.15s with a 0.06 stagger, so all ten traces drew almost
  // together while the page was still loading — by the time the user
  // looked, the lines were already there ("animation thik hoi nai").
  // Now it waits 1s until the hero has settled, then draws one by
  // one, slowly (1.6s each, 0.2s stagger — last done ~4.4s), each
  // line visibly growing from behind the image outward. Same
  // no-flash boot (CSS .hero-boot + pathLength={1}, no clearProps).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const traces = gsap.utils.toArray<SVGPathElement>(".circuit-trace");
      traces.forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      });
      gsap.to(traces, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: "power2.inOut",
        stagger: 0.2,
        delay: 1.0,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // V10 — pointer parallax on the circuit spread: the whole pattern
  // (ring + traces) drifts a few pixels toward the cursor. Mouse only.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = sectionRef.current;
    if (!el) return;
    const target = el.querySelector<HTMLElement>(".hero-spread");
    if (!target) return;
    const xTo = gsap.quickTo(target, "x", { duration: 0.9, ease: "power3.out" });
    const yTo = gsap.quickTo(target, "y", { duration: 0.9, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo(((e.clientX - r.left) / r.width - 0.5) * 14);
      yTo(((e.clientY - r.top) / r.height - 0.5) * 10);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden bg-white pt-[104px]">
      {/* aurora wash behind the pattern. Quiet, blue/cyan, rests under
          reduced motion. (V11: the constellation dots are removed.) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="anim-aurora absolute -top-32 left-[8%] h-[420px] w-[520px] rounded-full bg-cyan-bright/25 blur-[110px]" />
        <div className="anim-aurora-slow absolute top-40 right-[6%] h-[380px] w-[460px] rounded-full bg-royal/20 blur-[120px]" />
        <div className="anim-aurora absolute top-[420px] left-[38%] h-[300px] w-[380px] rounded-full bg-navy/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 lg:pt-14 lg:pb-20">
        {/* soft halo ellipse above the headline, like the reference */}
        <div
          aria-hidden="true"
          className="mx-auto h-14 w-[min(860px,82vw)] rounded-[100%] bg-lightcyan blur-2xl sm:h-16"
        />

        {/* centred headline — rotator kept, reference shows "Robots."
            V22 — the mobile size is 30px (was 36px) with tighter pill
            padding, so the longest word ("Possibilities.") stays on
            the same line as "Building" at 390px instead of dropping
            below it (measured: 142 + 252 = 402px at 36px in a 350px
            column; ~327px at 30px). Desktop sizes are untouched. */}
        <div className="text-center">
          <Reveal>
            <h1 className="mx-auto mt-4 max-w-5xl font-display text-[30px] leading-[1.04] font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[68px]">
              <StaggerWords text="Exploring Technology." base={0} />
              <br />
              <span className="stagger-word" style={{ "--sw-delay": "110ms" } as CSSProperties}>
                Building
              </span>{" "}
              <span
                ref={pillRef}
                className={`inline-block -rotate-[1.5deg] rounded-2xl px-3 py-1 whitespace-nowrap sm:px-4 ${ROTATE_WORDS[displayWord].pill}`}
              >
                <span key={displayWord} className="word-swap inline-block">
                  {ROTATE_WORDS[displayWord].word}
                </span>
              </span>
              {/* hidden twin for measuring the next word's width (V22):
                  same font (inherits the h1) + same padding, out of
                  flow and invisible, so offsetWidth reads true. */}
              <span
                ref={measureRef}
                aria-hidden="true"
                className="pointer-events-none absolute invisible inline-block px-3 py-1 whitespace-nowrap sm:px-4"
              />
            </h1>
          </Reveal>
        </div>

        {/* circuit spread with the photo slideshow in the centre ring.
            V18: no Reveal wrapper any more — the spread does not scale
            in separately; the trace draw IS its entrance (one opening
            animation, merged).
            V21: the draw is the OLD one again (V17 params) and the
            photo + ring are there from the very first frame — no
            glitch-in, no fade. */}
        <div className="hero-spread hero-boot relative mx-auto mt-10 max-w-6xl overflow-hidden sm:overflow-visible lg:mt-24">
          <div className="relative left-1/2 w-[720px] -translate-x-1/2 sm:left-auto sm:w-full sm:translate-x-0">
            <CircuitSpread className="circuit-glow h-auto w-full" glitching={glitching} />
            <RingSlideshow onGlitchChange={setGlitching} />
          </div>
        </div>

        {/* V11 intro block — mini "Meet Robayet" heading (same text as
            the old About h2, one line), shining intro paragraph, buttons,
            and the "- Robayet" signature centred below. The whole block
            sits 90px further from the pattern than before (was mt-12).
            V22 — on phones the gap is 64px (was 138px): the mobile hero
            had a big dead white stretch between the photo and the
            intro. Desktop keeps 138px. */}
        <div className="mt-16 text-center lg:mt-[138px]">
          <Reveal>
            <h2 className="font-display text-[13px] leading-tight font-extrabold tracking-tight whitespace-nowrap text-navy sm:text-lg lg:text-xl">
              Meet Robayet: Your <span className="text-royal">Robotics Partner.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="hero-intro-shine mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed">
              I&apos;m Md. Robayet Hossain, a student passionate about robotics, technology, and
              computer science. I enjoy exploring innovative ideas, participating in robotics
              competitions, and contributing to technology-driven communities.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#skills"
                className="btn-press group inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,59,189,0.35)] transition-all hover:-translate-y-0.5 hover:bg-navy hover:shadow-[0_16px_32px_rgba(7,28,73,0.4)]"
              >
                Explore My Skills
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal hover:shadow-[0_12px_28px_rgba(7,28,73,0.12)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get In Touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <p aria-hidden="true" className="mt-10 -rotate-1 font-hand text-[30px] font-semibold leading-none text-royal">
              — Robayet
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
