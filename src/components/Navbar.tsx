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
    const ids = ["home", "about", "experience", "projects", "achievements", "skills", "contact"];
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy/10 bg-white/90 shadow-[0_8px_30px_rgba(7,28,73,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-white/60 backdrop-blur-sm"
      }`}
    >
      {/* slim announcement strip — relab's top bar, with Robayet's own facts */}
      <div className="flex h-8 items-center justify-center gap-2.5 bg-navy px-4 text-[10.5px] font-semibold tracking-[0.18em] text-white/80 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-bright node-pulse" aria-hidden="true" />
        <span>Organizing Secretary · GCCRC</span>
        <span className="hidden text-white/30 sm:inline" aria-hidden="true">|</span>
        <span className="hidden sm:inline">Gazipur Cantonment College</span>
        <span className="hidden text-white/30 md:inline" aria-hidden="true">|</span>
        <span className="hidden md:inline">Robotics • Technology • Innovation</span>
      </div>
      <nav
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <a href="#home" className="group flex items-center gap-3" aria-label="Robayet Hossain — home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-royal font-display text-sm font-bold tracking-wider text-white transition-colors group-hover:bg-navy">
            {SITE.monogram}
          </span>
          <span className="font-display text-[15px] font-bold tracking-[0.14em] text-navy">
            ROBAYET HOSSAIN
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href.slice(1) ? "true" : undefined}
                className={`relative text-[13.5px] font-medium transition-colors ${
                  active === l.href.slice(1) ? "text-royal" : "text-navy/70 hover:text-royal"
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-[7px] left-0 h-[2px] bg-cyan-bright transition-all duration-300 ${
                    active === l.href.slice(1) ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn-press hidden items-center gap-1.5 rounded-full bg-royal px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(7,59,189,0.3)] transition-all hover:-translate-y-0.5 hover:bg-navy sm:inline-flex"
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn-press flex h-10 w-10 items-center justify-center border border-navy/15 text-navy lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-navy/10 bg-white lg:hidden">
          <ul className="space-y-1 px-5 py-4">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block px-2 py-2.5 text-[15px] font-medium ${
                    active === l.href.slice(1) ? "text-royal" : "text-navy/80"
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
    </header>
  );
}
