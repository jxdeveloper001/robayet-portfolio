"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { Reveal, SectionLabel } from "./decor";

export default function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = PROJECTS.find((p) => p.id === activeId) ?? null;

  return (
    <section id="projects" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="03" label="Selected Work" />
              <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-5xl">
                Things I&apos;ve <span className="text-royal">Explored &amp; Built.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-slate-text">
              Robotics experience showcases — competition participation and hands-on exposure,
              not claims of independently completed engineering projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className="h-full">
              <article className="group flex h-full flex-col border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/40 hover:shadow-[0_20px_45px_rgba(7,28,73,0.10)]">
                <div className="relative aspect-[3/2] overflow-hidden bg-offwhite">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-3 left-3 bg-navy/85 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                    {p.category}
                  </span>
                  <span className="absolute right-3 bottom-3 font-display text-4xl font-bold text-white/85 drop-shadow-[0_1px_6px_rgba(7,28,73,0.6)]">
                    {p.no}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-navy">{p.title}</h3>
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-text">{p.text}</p>
                  <p className="mt-4 text-[11.5px] tracking-wide text-slate-text/80 uppercase">
                    Temporary image — replace with real project photo
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-[13.5px] font-semibold text-royal transition-colors hover:text-navy"
                    aria-haspopup="dialog"
                  >
                    Explore Project
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project detail dialog — no fake links, only what is known. */}
      {active && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/60 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          onClick={() => setActiveId(null)}
        >
          <div
            className="w-full max-w-lg bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-royal uppercase">{active.category}</p>
                <h3 id="project-dialog-title" className="mt-2 font-display text-2xl font-bold text-navy">
                  {active.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-navy hover:border-royal hover:text-royal"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="relative mt-5 aspect-[16/9] overflow-hidden bg-offwhite">
              <Image src={active.image} alt={active.imageAlt} fill sizes="512px" className="object-cover" />
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-text">{active.detail}</p>
            <p className="mt-4 border-t border-navy/10 pt-4 text-[12.5px] leading-relaxed text-slate-text/80">
              Project photos shown here are temporary placeholders. Replace the image in
              <code className="mx-1 bg-offwhite px-1.5 py-0.5 font-mono text-[12px] text-royal">
                /public/projects/{active.id}.jpg
              </code>
              to update this showcase.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
