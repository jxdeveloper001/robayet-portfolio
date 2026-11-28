"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

export default function Footer() {
  // Year is read on the client: Next 16 prerendering rejects `new Date()`
  // during the static build. Renders 2026 until hydration, then the real year.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-royal font-display text-sm font-bold tracking-wider text-white">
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
            className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:border-cyan-bright hover:text-cyan-bright"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
