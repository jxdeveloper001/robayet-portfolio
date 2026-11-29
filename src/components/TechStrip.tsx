import { Bot, Cpu, Code2, Sparkles } from "lucide-react";
import { Reveal } from "./decor";

/** Technologies strip — V13: the five tools from the CV / brief now
 *  slide in ONE line, right to left, continuously, with wide gaps
 *  between them; the heading sits centred above the line. The old
 *  static wrapped row (heading on the left, items wrapping) is gone.
 *  The track holds two identical copies of the list so the -50% loop
 *  is seamless; the edges fade out with a mask. Reduced motion stops
 *  the slide (see globals.css). */
const TECH = [
  { icon: Bot, label: "Arduino" },
  { icon: Cpu, label: "ESP32" },
  { icon: Code2, label: "Python" },
  { icon: Code2, label: "HTML" },
  { icon: Sparkles, label: "Prompt Engineering" },
];

export default function TechStrip() {
  return (
    <section aria-label="Technologies Robayet works with" className="relative overflow-hidden border-y border-navy/5 bg-offwhite/70 py-12">
      <Reveal>
        <p className="text-center font-display text-[22px] leading-snug font-bold text-navy">
          Technologies I work with
        </p>
      </Reveal>

      <div className="tech-marquee-mask relative mt-7 overflow-hidden">
        <div className="tech-marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex items-center">
              {TECH.map((t) => {
                const Icon = t.icon;
                return (
                  <li
                    key={t.label}
                    className="group mx-10 flex items-center gap-2.5 text-slate-text transition-colors hover:text-royal lg:mx-16"
                  >
                    <Icon
                      className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="text-[16px] font-semibold whitespace-nowrap">{t.label}</span>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
