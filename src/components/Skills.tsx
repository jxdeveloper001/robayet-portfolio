import { Code2, Cpu, Megaphone, Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "@/data/site";
import { DecorImg, EyebrowPill, Parallax, Reveal } from "./decor";

const ICONS = { code: Code2, cpu: Cpu, megaphone: Megaphone, sparkles: Sparkles } as const;

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 overflow-hidden bg-white py-20 lg:py-28">
      {/* hexagon artwork drifting across the band */}
      <Parallax speed={-0.05} className="absolute -left-20 top-10 hidden w-[340px] opacity-60 lg:block">
        <DecorImg src="/decor/hexagons.jpg" width={736} height={368} motion="anim-drift anim-glow" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <EyebrowPill>Skills</EyebrowPill>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-bold tracking-tight text-navy sm:text-5xl">
              Tools, Technology <span className="text-royal">&amp; Exploration.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-text">
              What Robayet works with today — stated plainly, with no percentage bars or
              invented proficiency scores.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = ICONS[g.icon as keyof typeof ICONS];
            return (
              <Reveal key={g.title} delay={i * 100} from="up" className="h-full">
                <div
                  className={`group flex h-full flex-col rounded-[24px] border p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_48px_rgba(7,28,73,0.12)] ${
                    i % 2 === 0
                      ? "border-navy/8 bg-offwhite hover:border-royal/30"
                      : "border-royal/15 bg-lightcyan/50 hover:border-royal/40"
                  }`}
                >
                  <div className="flex items-center gap-3 border-b border-navy/10 pb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal shadow-[0_8px_18px_rgba(7,59,189,0.3)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[16px] leading-tight font-bold text-navy">{g.title}</h3>
                  </div>
                  <ul className="mt-4 flex-1 space-y-3">
                    {g.items.map((s) => (
                      <li key={s.name} className="flex items-start justify-between gap-3">
                        <span className="text-[14px] leading-snug font-medium text-navy/85">{s.name}</span>
                        <span className="shrink-0 rounded-full border border-royal/20 bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-royal">
                          {s.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
