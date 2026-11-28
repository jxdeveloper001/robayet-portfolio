"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NAV_LINKS, SITE } from "@/data/site";
import { CircuitCorner, Dots, Reveal, Sparkle, WavyLines } from "./decor";
import DecryptHeading from "./DecryptHeading";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  // Year is read on the client: Next 16 prerendering rejects `new Date()`
  // during the static build. Renders 2026 until hydration, then the real year.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const lampRef = useRef<HTMLDivElement>(null);

  // V9 — Lamp (21st.dev Lamp language): a cone of light drops from the
  // top of the footer onto the CTA headline, once on scroll into view.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = lampRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(el, {
        opacity: 0,
        scaleY: 0.55,
        transformOrigin: "top center",
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* soft glow + dots + circuit corners, video's dark-CTA mood */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-royal/30 blur-[120px]"
      />
      {/* lamp — light source + cone falling on the CTA headline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
        <div className="h-8 w-56 rounded-full bg-cyan-bright/50 blur-xl" />
      </div>
      <div
        ref={lampRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 mx-auto h-[340px] w-[min(720px,92vw)]"
        style={{
          clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
          background: "linear-gradient(to bottom, rgba(22,188,235,0.30), rgba(22,188,235,0.06) 70%, transparent)",
        }}
      />
      <Dots tone="white" className="absolute top-10 left-8 hidden h-24 w-32 opacity-60 lg:block" />
      <CircuitCorner className="pointer-events-none absolute -right-6 -bottom-8 w-44 opacity-25" />
      <CircuitCorner flip className="pointer-events-none absolute -top-4 -left-8 w-40 opacity-25" />
      <WavyLines tone="#16BCEB" lines={4} className="pointer-events-none absolute top-16 right-0 hidden w-[380px] opacity-15 lg:block" />
      <Sparkle float tone="white" className="absolute top-24 left-[16%] hidden h-5 w-5 lg:block" />
      <Sparkle float tone="cyan" className="absolute right-[14%] bottom-64 hidden h-6 w-6 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        {/* dark CTA — like the video's black footer block */}
        <Reveal className="text-center">
          <DecryptHeading
            className="mx-auto max-w-3xl font-display text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl"
            segments={[
              { text: "Let's build something", br: true },
              { text: "with " },
              { text: "technology.", cls: "text-cyan-bright" },
            ]}
          />
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-white/65">
            Robotics, competitions, or an idea that needs a builder — my inbox is open.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="btn-press group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-navy shadow-[0_14px_32px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-0.5 hover:bg-cyan-bright"
            >
              Get In Touch
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="btn-press inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-cyan-bright hover:text-cyan-bright"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {SITE.email}
            </a>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-10 border-t border-white/12 pt-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-royal font-display text-sm font-bold tracking-wider text-white">
                {SITE.monogram}
              </span>
              <span className="font-display text-[15px] font-bold tracking-[0.14em]">ROBAYET HOSSAIN</span>
            </a>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/60">
              Student, robotics enthusiast, and Organizing Secretary of the Gazipur Cantonment
              College Robotics Club — exploring technology and building possibilities.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-bold tracking-[0.22em] text-cyan-bright uppercase">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14px] text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-cyan-bright uppercase">Contact</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 block text-[14px] break-all text-white/70 transition-colors hover:text-white"
            >
              {SITE.email}
            </a>
            <a href={SITE.phoneHref} className="mt-2 block text-[14px] text-white/70 transition-colors hover:text-white">
              {SITE.phone}
            </a>
            <p className="mt-4 text-[13px] leading-relaxed text-white/50">
              {SITE.institution} · HSC Science, expected 2027
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="text-[13px] text-white/50">
            © {year} {SITE.shortName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-press inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:border-cyan-bright hover:text-cyan-bright"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
