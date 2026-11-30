import { Reveal } from "./decor";
import { CountUp } from "./AnimatedNumber";

const STATS = [
  { value: "2", count: 2, label: "National Competitions", sub: "BUET Robo Carnival · NRC 2026" },
  { value: "Top 20", label: "Robo Soccer", sub: "National Robotics Championship 2026" },
  { value: "4.50", label: "SSC GPA / 5.00", sub: "Bhawal Mirzapur Public School" },
  { value: "2", count: 2, label: "GCCRC Leadership Roles", sub: "Organizing Secretary · Media Secretary" },
] as const;

export default function StatsStrip() {
  return (
    <section
      aria-label="Robayet by the numbers"
      className="relative border-b border-navy/6 bg-white py-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 sm:px-8 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} from="up" className="group text-center">
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
              <div className="flex justify-center font-display text-[44px] leading-none font-extrabold tracking-tight text-royal tabular-nums sm:text-5xl">
                {"count" in s && s.count !== undefined ? <CountUp value={s.count} /> : s.value}
              </div>
              <span
                aria-hidden="true"
                className="mx-auto mt-3 block h-0.5 w-6 rounded-full bg-royal/25 transition-all duration-300 group-hover:w-10 group-hover:bg-cyan-bright"
              />
              <p className="mt-3 font-display text-[14px] font-bold tracking-wide text-navy transition-colors duration-300 group-hover:text-royal">
                {s.label}
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-slate-text">{s.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
