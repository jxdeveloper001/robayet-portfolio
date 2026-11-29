import { Reveal } from "./decor";
import { CountUp } from "./AnimatedNumber";

/** "By the numbers" band — relab's "120+ Trusted Brands" strip,
 *  with Robayet's own numbers. Every figure is from the CV.
 *  V10 — the two plain integer stats roll up with Vengeance UI's
 *  Animated Number once scrolled into view; "Top 20" and "4.50" stay
 *  as plain text (the roller only handles integers). */
const STATS = [
  { value: "2", count: 2, label: "National Competitions", sub: "BUET Robo Carnival · NRC 2026" },
  { value: "Top 20", label: "Robo Soccer", sub: "National Robotics Championship 2026" },
  { value: "4.50", label: "SSC GPA / 5.00", sub: "Bhawal Mirzapur Public School" },
  { value: "2", count: 2, label: "GCCRC Leadership Roles", sub: "Organizing Secretary · Media Secretary" },
];

export default function StatsStrip() {
  return (
    <section aria-label="Robayet by the numbers" className="relative border-b border-navy/5 bg-white py-12 lg:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 sm:px-8 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="text-center">
            <div className="flex justify-center font-display text-[44px] leading-none font-extrabold tracking-tight text-royal sm:text-5xl">
              {s.count !== undefined ? <CountUp value={s.count} /> : s.value}
            </div>
            <p className="mt-3 text-[13.5px] font-bold tracking-wide text-navy">{s.label}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-slate-text">{s.sub}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
