"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { scrollToTop } from "@/lib/lenis";
import { CircuitCorner, Dots } from "./decor";

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const id = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-royal/25 blur-[110px]"
      />
      <Dots tone="white" className="absolute top-6 left-8 hidden h-20 w-28 opacity-45 lg:block" />
      <CircuitCorner className="pointer-events-none absolute -right-6 -bottom-8 w-40 opacity-20" />
      <CircuitCorner flip className="pointer-events-none absolute -top-6 -left-8 w-36 opacity-20" />

      <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-8 lg:pt-14 lg:pb-10">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="text-[13px] leading-relaxed text-white/50">
            © {year} {SITE.shortName}. All rights reserved.{" "}
            <span className="mx-1.5 text-white/25" aria-hidden="true">·</span>
            <span>
              Developed by{" "}
              <a
                href="https://jnx-dev.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white/85 transition-colors duration-200 hover:text-cyan-bright focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-bright/60"
              >
                JNX
              </a>
            </span>
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="btn-press inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:border-cyan-bright hover:text-cyan-bright"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
