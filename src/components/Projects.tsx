"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { Dots, EyebrowPill, GearCluster, Parallax, Reveal } from "./decor";

/** Projects — relab structure: a soft gradient panel with the heading
 *  centered and the project photos floating tilted around it (like
 *  "Creators For Every Brand"), then the cards in a snap carousel
 *  with Prev / Next controls (like "Creator Solutions"). */
export default function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = PROJECTS.find((p) => p.id === activeId) ?? null;
  const trackRef = useRef<HTMLDivElement>(null);

  // Hero robot chips dispatch "open-project" — open that project's dialog
  // with the morph animation (Roman's icon → detail view).
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (PROJECTS.some((p) => p.id === id)) {
        setActiveId(id);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 420) + 24;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const photoTags = ["Fire Fighting", "Line Following", "Robo Soccer"];

  return (
    <section id="projects" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* gear cluster, drawn in code: meshing gears turning inside circular medallions */}
      <Parallax speed={-0.06} className="absolute -top-16 -right-16 hidden w-[300px] lg:block">
        <div className="overflow-hidden rounded-full">
          <GearCluster className="h-auto w-full" />
        </div>
      </Parallax>
      <Parallax speed={0.08} className="absolute -bottom-20 -left-20 hidden w-[240px] lg:block">
        <div className="overflow-hidden rounded-full opacity-80">
          <GearCluster className="h-auto w-full" />
        </div>
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* gradient panel — heading centered, photos floating tilted around it */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-lightcyan via-[#EAF3FF] to-white px-6 py-14 text-center sm:px-10 lg:py-20">
            <Dots className="absolute top-6 left-6 hidden h-20 w-28 opacity-70 lg:block" />
            <Dots tone="royal" className="absolute right-6 bottom-6 hidden h-20 w-28 opacity-60 lg:block" />

            {/* floating tilted photos around the heading */}
            {PROJECTS.map((p, i) => (
              <div
                key={p.id}
                aria-hidden="true"
                className={`anim-float absolute hidden w-32 lg:block xl:w-40 ${
                  i === 0
                    ? "top-8 left-8 -rotate-6"
                    : i === 1
                      ? "top-6 right-8 rotate-5"
                      : "bottom-8 left-14 rotate-3"
                }`}
                style={{ animationDelay: `${i * 0.9}s` }}
              >
                <div className="overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(7,28,73,0.18)]">
                  <Image
                    src={p.image}
                    alt=""
                    width={320}
                    height={213}
                    sizes="160px"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                <span className="mt-2 inline-block rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wide text-royal shadow-sm">
                  #{photoTags[i]}
                </span>
              </div>
            ))}

            <div className="relative">
              <EyebrowPill tone="cyan">Selected Work</EyebrowPill>
              <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-extrabold tracking-tight text-navy sm:text-5xl">
                Things I&apos;ve <span className="text-royal">Explored &amp; Built.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-slate-text">
                Robotics experience showcases — competition participation and hands-on exposure,
                not claims of independently completed engineering projects.
              </p>
            </div>
          </div>
        </Reveal>

        {/* carousel controls — relab's Prev / Next */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <p className="text-[13px] font-medium tracking-wide text-slate-text">
            Swipe or use the arrows to explore the projects
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous project"
              className="btn-press flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-all hover:border-royal hover:bg-royal hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next project"
              className="btn-press flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-all hover:border-royal hover:bg-royal hover:text-white"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* snap carousel of project cards */}
        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8"
        >
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 110}
              from="up"
              className="h-full min-w-[86%] snap-start sm:min-w-[420px] lg:min-w-[calc(33.333%-16px)]"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-navy/8 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-royal/30 hover:shadow-[0_24px_50px_rgba(7,28,73,0.13)]">
                <div className="relative aspect-[3/2] overflow-hidden bg-offwhite">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] group-hover:rotate-[0.5deg]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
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
                    className="btn-press group mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-lightcyan px-4 py-2 text-[13.5px] font-semibold text-royal transition-all hover:bg-royal hover:text-white"
                    aria-haspopup="dialog"
                  >
                    Explore Project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project detail dialog — morphs open (zoom + un-blur), Roman style. */}
      {active && (
        <div
          className="backdrop-fade fixed inset-0 z-[70] flex items-end justify-center bg-navy/60 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
          onClick={() => setActiveId(null)}
        >
          <div
            className="dialog-pop w-full max-w-lg rounded-[24px] bg-white p-7 shadow-2xl sm:p-8"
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
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy hover:border-royal hover:text-royal"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl bg-offwhite">
              <Image src={active.image} alt={active.imageAlt} fill sizes="512px" className="object-cover" />
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-text">{active.detail}</p>
            <p className="mt-4 border-t border-navy/10 pt-4 text-[12.5px] leading-relaxed text-slate-text/80">
              Project photos shown here are temporary placeholders. Replace the image in
              <code className="mx-1 rounded bg-offwhite px-1.5 py-0.5 font-mono text-[12px] text-royal">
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
