"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { PROJECTS } from "@/data/site";
import { EyebrowPill, GearCluster, Reveal, Sparkle } from "./decor";
import DetailModal from "./DetailModal";
import { scrollToElement } from "@/lib/lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const PROJECT_TAGS: Record<string, readonly string[]> = {
  "fire-fighting": ["Fire Fighting Robot", "Team GCCRC"],
  "line-following": ["Line Following Robot", "Arduino", "ESP32"],
  "robo-soccer": ["Robo Soccer", "NRC 2026", "Top 20"],
};

const BASE_PX_PER_SEC = 54;

export default function Projects() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const halfRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const speedRef = useRef({ factor: 1 });

  const active = useMemo(() => PROJECTS.find((p) => p.id === activeId) ?? null, [activeId]);
  // Two repeats per half guarantee zero blank gap across wide viewports before wrap
  const halfItems = useMemo(() => [...PROJECTS, ...PROJECTS], []);

  const openModal = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (PROJECTS.some((p) => p.id === id)) {
        setActiveId(id);
        const el = document.getElementById("projects");
        if (el) scrollToElement(el);
      }
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const halfEl = halfRef.current;
    if (!halfEl) return;
    const measure = () => {
      halfWidthRef.current = halfEl.offsetWidth;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(halfEl);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    gsap.to(speedRef.current, {
      factor: activeId ? 0.08 : 1,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [activeId, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !inView || tabHidden) return;
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const halfW = halfWidthRef.current;
      if (halfW > 0) {
        let next = offsetRef.current + BASE_PX_PER_SEC * speedRef.current.factor * dt;
        if (next >= halfW) {
          next -= halfW;
        }
        offsetRef.current = next;
        track.style.transform = `translate3d(-${next.toFixed(2)}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, inView, tabHidden]);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType !== "mouse" || activeId) return;
      gsap.to(speedRef.current, {
        factor: 0.2,
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [reducedMotion, activeId],
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType !== "mouse" || activeId) return;
      gsap.to(speedRef.current, {
        factor: 1,
        duration: 0.65,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [reducedMotion, activeId],
  );

  const renderCard = (p: (typeof PROJECTS)[number], keyPrefix: string, idx: number, isDuplicate: boolean) => {
    const isPrimaryCard = !isDuplicate && idx < PROJECTS.length;
    return (
      <div
        key={`${keyPrefix}-${p.id}-${idx}`}
        className="w-[285px] shrink-0 py-3 sm:w-[335px] lg:w-[365px]"
      >
        <button
          type="button"
          tabIndex={isPrimaryCard ? 0 : -1}
          onClick={() => openModal(p.id)}
          aria-haspopup="dialog"
          aria-label={`View details for ${p.title}`}
          className="group block w-full cursor-pointer overflow-hidden rounded-[12px] border border-navy/10 bg-white text-left shadow-[0_8px_22px_rgba(7,28,73,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-royal/30 hover:shadow-[0_18px_38px_rgba(7,28,73,0.12)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-offwhite">
            <Image
              src={p.image}
              alt={p.imageAlt}
              fill
              sizes="(max-width: 640px) 285px, (max-width: 1024px) 335px, 365px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
            />
          </div>
          <div className="border-t border-navy/8 px-6 py-5">
            <h3 className="font-display text-[18px] leading-snug font-bold tracking-tight text-navy transition-colors duration-300 group-hover:text-royal">
              {p.title}
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-[2px] w-7 rounded-full bg-royal/25 transition-all duration-300 group-hover:w-14 group-hover:bg-royal"
            />
          </div>
        </button>
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="projects" className="relative scroll-mt-20 overflow-hidden bg-white py-24 lg:py-32">
      <div className="pointer-events-none absolute -top-16 -right-16 hidden w-[260px] opacity-70 lg:block">
        <GearCluster className="h-auto w-full" />
      </div>
      <div className="pointer-events-none absolute -bottom-20 -left-20 hidden w-[220px] opacity-60 lg:block">
        <GearCluster className="h-auto w-full" />
      </div>
      <Sparkle float className="pointer-events-none absolute top-24 right-[18%] hidden h-6 w-6 lg:block" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <EyebrowPill tone="cyan">Projects</EyebrowPill>
          <h2 className="mt-5 font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-navy sm:text-[38px] lg:text-[42px]">
            Explore my most <span className="text-royal">successful projects.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-slate-text">
            Robotics experience showcases — competition participation and hands-on
            exposure, not claims of independently completed engineering projects.
          </p>
        </Reveal>

        {reducedMotion ? (
          <Reveal delay={80} className="mt-12 lg:mt-14">
            <div className="grid gap-8 md:grid-cols-3">
              {PROJECTS.map((p, idx) => renderCard(p, "static", idx, false))}
            </div>
          </Reveal>
        ) : (
          <Reveal delay={80} className="mt-12 lg:mt-14">
            <div
              ref={viewportRef}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              className="projects-marquee-mask relative overflow-hidden"
            >
              <div ref={trackRef} className="flex w-max will-change-transform">
                {/* Half A (contains primary keyboard-focusable cards on first set) */}
                <div ref={halfRef} className="flex shrink-0 items-stretch gap-8 pr-8">
                  {halfItems.map((p, idx) => renderCard(p, "half-a", idx, false))}
                </div>
                {/* Half B (identical mirror for seamless zero-gap infinite wrap) */}
                <div aria-hidden="true" className="flex shrink-0 items-stretch gap-8 pr-8">
                  {halfItems.map((p, idx) => renderCard(p, "half-b", idx, true))}
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <DetailModal
        open={Boolean(active)}
        onClose={() => setActiveId(null)}
        titleId="project-dialog-title"
        closeLabel="Close project details"
        eyebrow={active ? `${active.category} · ${active.no}` : undefined}
        title={active?.title ?? ""}
        maxWidthClass="max-w-xl"
        media={
          active && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-offwhite ring-1 ring-navy/10">
              <Image src={active.image} alt={active.imageAlt} fill sizes="560px" className="object-cover" />
              <span className="absolute right-3 bottom-3 font-display text-3xl font-bold text-white/90 drop-shadow-[0_1px_6px_rgba(7,28,73,0.65)]">
                {active.no}
              </span>
            </div>
          )
        }
      >
        {active && (
          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-royal/80 uppercase">Overview</p>
              <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-navy/90">{active.text}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-royal/80 uppercase">Experience Details</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-text">{active.detail}</p>
            </div>
            {PROJECT_TAGS[active.id] && (
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] text-royal/80 uppercase">Focus &amp; Technologies</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROJECT_TAGS[active.id].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-lightcyan px-3 py-1 text-[12px] font-semibold text-royal"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <p className="border-t border-navy/10 pt-4 text-[12.5px] leading-relaxed text-slate-text/80">
              Project photos shown here are temporary placeholders. Replace the image in
              <code className="mx-1 rounded bg-offwhite px-1.5 py-0.5 font-mono text-[12px] text-royal">
                /public/projects/{active.id}.jpg
              </code>
              to update this showcase.
            </p>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
