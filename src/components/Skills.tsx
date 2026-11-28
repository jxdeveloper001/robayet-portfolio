import { Code2, Cpu, Megaphone, Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "@/data/site";
import { Reveal, SectionLabel } from "./decor";

const ICONS = { code: Code2, cpu: Cpu, megaphone: Megaphone, sparkles: Sparkles } as const;

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-offwhite py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="05" label="Skills" />
          <h2 className="mt-5 font-display text-4xl leading-[1.08] font-bold tracking-tight text-navy sm:text-5xl">
            Tools, Technology <span className="text-royal">&amp; Exploration.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-slate-text">
            What Robayet works with today — stated plainly, with no percentage bars or
            invented proficiency scores.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = ICONS[g.icon as keyof typeof ICONS];
            return (
              <Reveal key={g.title} delay={i * 90} className="h-full">
                <div className="flex h-full flex-col border border-navy/10 bg-white p-6">
                  <div className="flex items-center gap-3 border-b border-navy/10 pb-4">
                    <span className="flex h-10 w-10 items-center justify-center bg-lightcyan">
                      <Icon className="h-5 w-5 text-royal" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[16px] leading-tight font-bold text-navy">{g.title}</h3>
                  </div>
                  <ul className="mt-4 flex-1 space-y-3">
                    {g.items.map((s) => (
                      <li key={s.name} className="flex items-start justify-between gap-3">
                        <span className="text-[14px] leading-snug font-medium text-navy/85">{s.name}</span>
                        <span className="shrink-0 border border-royal/20 bg-lightcyan/60 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-royal">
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
