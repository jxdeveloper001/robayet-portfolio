"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_IMAGES } from "@/data/site";

const INTERVAL_MS = 4500;

/**
 * Cross-dissolve slideshow of the three supplied hero photos.
 * - All slides are stacked; only opacity changes (no slide/cut).
 * - Auto-advance pauses on hover, on manual selection, and when the
 *   section leaves the viewport. Respects prefers-reduced-motion
 *   (no auto-advance; first image only).
 */
export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % HERO_IMAGES.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused, inView, reducedMotion]);

  const goTo = useCallback((i: number) => {
    setIndex(i);
    setPaused(true); // manual interaction pauses autoplay
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Md. Robayet Hossain at a robotics championship"
    >
      {/* soft diagonal blue frame, from reference image 1 */}
      <div aria-hidden="true" className="absolute -top-3 -right-3 h-full w-full rounded-[28px] bg-royal/10 [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]" />

      <div className="card-float relative aspect-[3/4] w-full overflow-hidden rounded-[28px] border border-navy/5 bg-offwhite">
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
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover object-top"
              priority={i === 0}
            />
          </div>
        ))}

        {/* floating fact cards overlap the frame's lower corners, so no
            caption chip here — the cards already carry the facts. */}
        <div className="absolute top-4 right-4 rounded-full bg-white/90 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-royal/70">
          IMG {String(index + 1).padStart(2, "0")} / {String(HERO_IMAGES.length).padStart(2, "0")}
        </div>
      </div>

      {/* slide indicators */}
      <div className="mt-5 flex items-center gap-2.5" role="tablist" aria-label="Choose hero photo">
        {HERO_IMAGES.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show photo ${i + 1} of ${HERO_IMAGES.length}`}
            onClick={() => goTo(i)}
            className={`h-[3px] transition-all duration-500 ${
              i === index ? "w-10 bg-royal" : "w-5 bg-navy/20 hover:bg-cyan-bright"
            }`}
          />
        ))}
        <span className="ml-2 text-[11px] font-medium tracking-[0.14em] text-slate-text uppercase">
          {paused ? "Paused" : "Auto-playing"}
        </span>
      </div>
    </div>
  );
}
