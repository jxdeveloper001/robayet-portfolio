import { Bot, Cpu, Code2, Sparkles } from "lucide-react";
import { Reveal } from "./decor";

/** Technologies strip — the video's "Connect with the apps" strip,
 *  with Robayet's own tools. Every item is from the CV / brief. */
const TECH = [
  { icon: Bot, label: "Arduino" },
  { icon: Cpu, label: "ESP32" },
  { icon: Code2, label: "Python" },
  { icon: Code2, label: "HTML" },
  { icon: Sparkles, label: "Prompt Engineering" },
];

export default function TechStrip() {
  return (
    <section aria-label="Technologies Robayet works with" className="relative border-y border-navy/5 bg-offwhite/70 py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 sm:justify-between sm:px-8">
        <Reveal from="left">
          <p className="max-w-[220px] font-display text-[17px] leading-snug font-bold text-navy">
            Technologies I work with
          </p>
        </Reveal>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {TECH.map((t, i) => {
            const Icon = t.icon;
            return (
              <Reveal key={t.label} delay={i * 80}>
                <li className="group flex items-center gap-2.5 text-slate-text transition-colors hover:text-royal">
                  <Icon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" aria-hidden="true" />
                  <span className="text-[15px] font-semibold">{t.label}</span>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
