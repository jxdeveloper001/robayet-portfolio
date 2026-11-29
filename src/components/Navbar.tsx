"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indication via IntersectionObserver.
  useEffect(() => {
    const ids = ["home", "experience", "projects", "achievements", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* slim announcement strip — relab's top bar, with Robayet's own facts */}
      <div className="flex h-8 items-center justify-center gap-2.5 bg-navy px-4 text-[10.5px] font-semibold tracking-[0.18em] text-white/80 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-bright node-pulse" aria-hidden="true" />
        <span>Organizing Secretary · GCCRC</span>
        <span className="hidden text-white/30 sm:inline" aria-hidden="true">|</span>
        <span className="hidden sm:inline">Gazipur Cantonment College</span>
        <span className="hidden text-white/30 md:inline" aria-hidden="true">|</span>
        <span className="hidden md:inline">Robotics • Technology • Innovation</span>
      </div>

      {/* V11 — floating oval pill nav: centred, rounded-full, glassy;
          its shadow deepens once the page scrolls. The old full-width
          bar is gone; links hover as pills, like the site's buttons.
          V13 — the pill is LIQUID GLASS: a watery gradient, heavy blur
          and a slow light sheen drifting across it (see .liquid-header
          in globals.css); every hover in the header eases over 500ms. */}
      <div className="mx-auto mt-2 w-[min(1120px,calc(100%-1.5rem))]">
        <nav
          className={`liquid-header relative flex h-[60px] items-center justify-between overflow-hidden rounded-full px-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 ${
            scrolled ? "is-scrolled" : ""
          }`}
          aria-label="Main navigation"
        >
          <a href="#home" className="group flex items-center gap-3" aria-label="Robayet Hossain — home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-royal font-display text-sm font-bold tracking-wider text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-navy">
              {SITE.monogram}
            </span>
            <span className="font-display text-[15px] font-bold tracking-[0.14em] text-navy transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-royal">
              ROBAYET HOSSAIN
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] ${
                    active === l.href.slice(1)
                      ? "bg-royal/10 text-royal"
                      : "text-navy/70 hover:bg-royal/10 hover:text-royal"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="btn-press group hidden items-center gap-1.5 rounded-full bg-royal px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(7,59,189,0.3)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-navy sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="btn-press flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-royal hover:text-royal lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="mt-2 rounded-[24px] bg-white shadow-[0_16px_40px_rgba(7,28,73,0.16)] ring-1 ring-navy/10 lg:hidden">
            <ul className="space-y-1 px-5 py-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-full px-3 py-2.5 text-[15px] font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active === l.href.slice(1)
                        ? "bg-royal/10 text-royal"
                        : "text-navy/80 hover:bg-royal/10 hover:text-royal"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-royal px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Let&apos;s Connect
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
